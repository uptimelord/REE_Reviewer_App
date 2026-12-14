import {
  constantTimeEqual,
  deriveProfileId,
  ensureSchema,
  jsonResponse,
  mergeQuestionMaps,
  mergeSessions,
  runChunkedBatch,
} from "./db.js";

const MAX_BODY_BYTES = 1_500_000;
const MAX_CUSTOM_PACKS = 20;

export const R2_FREE_CAPS = {
  storageBytes: 8_000_000_000,   // 8.0 GB safety cap (below 10 GB R2 free tier)
  dailyClassB: 50_000,           // 50k reads/day (below 100k D1/Workers daily free tier)
  monthlyClassB: 8_000_000,      // 8M reads/month (below 10M R2 Class B free tier)
  monthlyClassA: 800_000,        // 800k writes/month (Worker itself performs 0 Class A ops)
};
const TTS_CLIP_HASH_RE = /^([a-f0-9]{64})\.mp3$/;

function getUtcPeriodKeys(now = new Date()) {
  const iso = now.toISOString();
  const day = iso.slice(0, 10);
  const month = iso.slice(0, 7);
  return { day, month, dayKey: `day:${day}`, monthKey: `month:${month}` };
}

async function readR2Usage(db, now = new Date()) {
  await ensureSchema(db);
  const { day, month, dayKey, monthKey } = getUtcPeriodKeys(now);
  const [dayRow, monthRow] = await Promise.all([
    db.prepare("SELECT class_b_ops FROM r2_usage_caps WHERE period_key = ?").bind(dayKey).first(),
    db.prepare("SELECT class_b_ops FROM r2_usage_caps WHERE period_key = ?").bind(monthKey).first(),
  ]);
  return {
    day,
    dayReads: Number(dayRow?.class_b_ops) || 0,
    month,
    monthReads: Number(monthRow?.class_b_ops) || 0,
  };
}

async function consumeR2ClassBQuota(db, now = new Date()) {
  const usage = await readR2Usage(db, now);
  if (usage.dayReads >= R2_FREE_CAPS.dailyClassB || usage.monthReads >= R2_FREE_CAPS.monthlyClassB) {
    return { allowed: false, ...usage };
  }
  const { dayKey, monthKey } = getUtcPeriodKeys(now);
  const updatedAt = now.toISOString();
  const upsertSql = `INSERT INTO r2_usage_caps (period_key, period_type, class_b_ops, bytes_served, updated_at)
    VALUES (?, ?, 1, 0, ?)
    ON CONFLICT(period_key) DO UPDATE SET
      class_b_ops = class_b_ops + 1,
      updated_at = excluded.updated_at`;
  await db.batch([
    db.prepare(upsertSql).bind(dayKey, "day", updatedAt),
    db.prepare(upsertSql).bind(monthKey, "month", updatedAt),
  ]);
  return {
    allowed: true,
    day: usage.day,
    dayReads: usage.dayReads + 1,
    month: usage.month,
    monthReads: usage.monthReads + 1,
  };
}

async function handleHealth(env) {
  const dbBound = Boolean(env && env.DB && typeof env.DB.prepare === "function");
  const accessCodeRequired = Boolean(env && env.ACCESS_CODE);
  const libraryBound = Boolean(env && env.LIBRARY_BUCKET);
  const audioBucketBound = Boolean(env && env.AUDIO_BUCKET);

  if (!dbBound) {
    return jsonResponse({
      ok: true,
      mode: "cloudflare-workers-static",
      dbBound: false,
      accessCodeRequired,
      libraryBound,
      audioBucketBound,
      message: "Attach a D1 SQLite database binding named DB to enable cross-device sync.",
    });
  }

  try {
    await ensureSchema(env.DB);
    await env.DB.prepare("SELECT 1 AS alive").first();
    return jsonResponse({
      ok: true,
      mode: "cloudflare-d1-sqlite",
      dbBound: true,
      accessCodeRequired,
      libraryBound,
      audioBucketBound,
    });
  } catch (err) {
    console.error(JSON.stringify({ event: "d1_health_error", message: String(err?.message || err) }));
    return jsonResponse(
      {
        ok: false,
        mode: "cloudflare-d1-sqlite",
        dbBound: true,
        accessCodeRequired,
        libraryBound,
        audioBucketBound,
        error: "Could not reach the D1 SQLite database.",
      },
      503
    );
  }
}

async function readProfileState(db, profileId) {
  const [qRes, sRes, pRes, activityRes, goal] = await Promise.all([
    db
      .prepare(
        `SELECT question_id, attempts, correct, last_correct, last_choice, last_seen
         FROM question_progress WHERE profile_id = ?`
      )
      .bind(profileId)
      .all(),
    db
      .prepare(
        `SELECT id, date, pack_id, pack_title, mode, score, total, duration_sec, items_json
         FROM exam_sessions WHERE profile_id = ? ORDER BY date DESC LIMIT 100`
      )
      .bind(profileId)
      .all(),
    db
      .prepare(`SELECT pack_id, pack_json FROM custom_packs WHERE profile_id = ?`)
      .bind(profileId)
      .all(),
    db.prepare(
      `SELECT day, json_group_object(question_id, json_array(first_at, first_correct)) AS answers
       FROM practice_activity WHERE profile_id = ? AND day >= date('now', '-372 days') GROUP BY day`
    ).bind(profileId).all(),
    db.prepare("SELECT percent, updated_at AS updatedAt FROM mastery_goals WHERE profile_id = ?")
      .bind(profileId).first(),
  ]);

  const questions = {};
  for (const row of qRes.results || []) {
    questions[row.question_id] = {
      attempts: Number(row.attempts) || 0,
      correct: Number(row.correct) || 0,
      lastCorrect: Boolean(row.last_correct),
      lastChoice: row.last_choice === null || row.last_choice === undefined ? null : Number(row.last_choice),
      lastSeen: row.last_seen,
    };
  }

  const sessions = (sRes.results || []).map((row) => {
    let items = null;
    if (row.items_json) {
      try {
        items = JSON.parse(row.items_json);
      } catch (_) {}
    }
    return {
      id: row.id,
      date: row.date,
      packId: row.pack_id,
      packTitle: row.pack_title,
      mode: row.mode,
      score: Number(row.score) || 0,
      total: Number(row.total) || 1,
      durationSec: Number(row.duration_sec) || 0,
      ...(items ? { items } : {}),
    };
  });

  const customPacks = [];
  for (const row of pRes.results || []) {
    try {
      customPacks.push(JSON.parse(row.pack_json));
    } catch (_) {}
  }

  const activity = Object.fromEntries((activityRes.results || []).map(row => [row.day, JSON.parse(row.answers)]));
  return { progress: { questions, sessions, activity, goal }, customPacks };
}

// A repeated sync must not add a second attempt. Keep the earliest result per
// question and local date, even if devices reconnect in the opposite order.
function mergePractice(db, profileId, server, client, writes) {
  const goal = client.goal;
  if (Number.isFinite(goal?.percent) && goal.percent >= 1 && goal.percent <= 100 &&
      Number.isSafeInteger(goal.updatedAt) && goal.updatedAt > (server.goal?.updatedAt || 0)) {
    server.goal = { percent: goal.percent, updatedAt: goal.updatedAt };
    writes.push(db.prepare(
      `INSERT INTO mastery_goals (profile_id, percent, updated_at) VALUES (?, ?, ?)
       ON CONFLICT(profile_id) DO UPDATE SET percent = excluded.percent, updated_at = excluded.updated_at
       WHERE excluded.updated_at > mastery_goals.updated_at`
    ).bind(profileId, goal.percent, goal.updatedAt));
  }

  const now = Date.now();
  for (const [day, answers] of Object.entries(client.activity || {})) {
    if (!/^\d{4}-\d\d-\d\d$/.test(day) || !answers || typeof answers !== "object") continue;
    const midnight = Date.parse(day);
    if (!Number.isFinite(midnight) || midnight > now + 86400000 || midnight < now - 372 * 86400000) continue;
    const saved = server.activity[day] || Object.create(null);
    const updates = Object.create(null);
    for (const [id, pair] of Object.entries(answers)) {
      if (!id || id.length > 120 || !Array.isArray(pair)) continue;
      const [time, correct] = pair;
      if (!Number.isSafeInteger(time) || Math.abs(time - midnight) > 2 * 86400000 ||
          ![0, 1, null].includes(correct)) continue;
      if (Object.hasOwn(saved, id) && saved[id][0] <= time) continue;
      updates[id] = [time, correct];
    }
    if (!Object.keys(updates).length) continue;
    server.activity[day] = { ...saved, ...updates };
    // One statement per changed day, including a whole exam submitted together.
    writes.push(db.prepare(
      `INSERT INTO practice_activity (profile_id, day, question_id, first_at, first_correct)
       SELECT ?, ?, key, json_extract(value, '$[0]'), json_extract(value, '$[1]') FROM json_each(?) WHERE 1
       ON CONFLICT(profile_id, day, question_id) DO UPDATE SET
         first_at = excluded.first_at, first_correct = excluded.first_correct
       WHERE excluded.first_at < practice_activity.first_at`
    ).bind(profileId, day, JSON.stringify(updates)));
  }
}

async function handleSync(request, env) {
  if (!env || !env.DB) {
    return jsonResponse(
      { ok: false, error: "Cloudflare D1 database binding 'DB' is not configured yet." },
      503
    );
  }

  const requiredCode = env.ACCESS_CODE ? String(env.ACCESS_CODE) : "";
  const providedKey = String(request.headers.get("X-Sync-Key") || "").trim();
  const providedAccess = String(request.headers.get("X-Access-Code") || "").trim();

  if (requiredCode && !constantTimeEqual(providedAccess || providedKey, requiredCode)) {
    return jsonResponse({ ok: false, error: "Invalid access code." }, 401);
  }

  if (providedKey.length < 6 || providedKey.length > 128) {
    return jsonResponse(
      { ok: false, error: "Sync passphrase must be between 6 and 128 characters." },
      400
    );
  }

  const contentLength = Number(request.headers.get("Content-Length") || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: "Sync payload exceeds size limit." }, 413);
  }

  let body;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, error: "Sync payload exceeds size limit." }, 413);
    }
    body = raw ? JSON.parse(raw) : {};
  } catch (_) {
    return jsonResponse({ ok: false, error: "Invalid JSON request body." }, 400);
  }

  const action = String(body.action || "merge");
  const now = new Date().toISOString();

  try {
    await ensureSchema(env.DB);
    const profileId = await deriveProfileId(providedKey);

    await env.DB.prepare(
      `INSERT INTO profiles (profile_id, created_at, updated_at)
       VALUES (?, ?, ?)
       ON CONFLICT(profile_id) DO UPDATE SET updated_at = excluded.updated_at`
    )
      .bind(profileId, now, now)
      .run();

    if (action === "pull") {
      const serverState = await readProfileState(env.DB, profileId);
      return jsonResponse({ ok: true, ...serverState, syncedAt: now });
    }

    if (action === "reset") {
      await env.DB.batch([
        env.DB.prepare(`DELETE FROM question_progress WHERE profile_id = ?`).bind(profileId),
        env.DB.prepare(`DELETE FROM exam_sessions WHERE profile_id = ?`).bind(profileId),
        env.DB.prepare(`DELETE FROM practice_activity WHERE profile_id = ?`).bind(profileId),
      ]);
      const serverState = await readProfileState(env.DB, profileId);
      return jsonResponse({ ok: true, ...serverState, syncedAt: now });
    }

    if (action !== "merge" && action !== "push") {
      return jsonResponse({ ok: false, error: "Unsupported sync action." }, 400);
    }

    const serverState = await readProfileState(env.DB, profileId);
    const clientProgress = body.progress && typeof body.progress === "object" ? body.progress : {};
    const clientQuestions =
      clientProgress.questions && typeof clientProgress.questions === "object"
        ? clientProgress.questions
        : {};
    const clientSessions = Array.isArray(clientProgress.sessions) ? clientProgress.sessions : [];
    const clientCustomPacks = Array.isArray(body.customPacks) ? body.customPacks : [];

    const mergedQuestions = mergeQuestionMaps(serverState.progress.questions, clientQuestions);
    const mergedSessions = mergeSessions(serverState.progress.sessions, clientSessions, 100);

    const writeStmts = [];
    mergePractice(env.DB, profileId, serverState.progress, clientProgress, writeStmts);

    for (const [qId, rec] of Object.entries(mergedQuestions)) {
      const prev = serverState.progress.questions[qId];
      const changed =
        !prev ||
        prev.attempts !== rec.attempts ||
        prev.correct !== rec.correct ||
        prev.lastCorrect !== rec.lastCorrect ||
        prev.lastChoice !== rec.lastChoice ||
        prev.lastSeen !== rec.lastSeen;
      if (changed) {
        writeStmts.push(
          env.DB.prepare(
            `INSERT INTO question_progress
              (profile_id, question_id, attempts, correct, last_correct, last_choice, last_seen, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)
             ON CONFLICT(profile_id, question_id) DO UPDATE SET
               attempts = excluded.attempts,
               correct = excluded.correct,
               last_correct = excluded.last_correct,
               last_choice = excluded.last_choice,
               last_seen = excluded.last_seen,
               updated_at = excluded.updated_at`
          ).bind(
            profileId,
            qId,
            rec.attempts,
            rec.correct,
            rec.lastCorrect ? 1 : 0,
            rec.lastChoice,
            rec.lastSeen,
            now
          )
        );
      }
    }

    const existingSessionMap = new Map(serverState.progress.sessions.map((s) => [s.id, s]));
    for (const sess of mergedSessions) {
      const prev = existingSessionMap.get(sess.id);
      const needsWrite = !prev || (!prev.items && sess.items);
      if (needsWrite) {
        writeStmts.push(
          env.DB.prepare(
            `INSERT INTO exam_sessions
              (id, profile_id, date, pack_id, pack_title, mode, score, total, duration_sec, items_json, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
             ON CONFLICT(id) DO UPDATE SET
               items_json = COALESCE(excluded.items_json, exam_sessions.items_json)`
          ).bind(
            sess.id,
            profileId,
            sess.date,
            sess.packId,
            sess.packTitle,
            sess.mode,
            sess.score,
            sess.total,
            sess.durationSec,
            sess.items ? JSON.stringify(sess.items) : null,
            now
          )
        );
      }
    }

    const mergedPackMap = new Map();
    for (const p of serverState.customPacks) {
      if (p && p.id) mergedPackMap.set(String(p.id), p);
    }
    const existingPackIds = new Set(mergedPackMap.keys());
    for (const p of clientCustomPacks.slice(0, MAX_CUSTOM_PACKS)) {
      if (!p || !p.id || !p.title || !Array.isArray(p.questions) || p.questions.length === 0) {
        continue;
      }
      const pId = String(p.id).slice(0, 120);
      const cleanPack = { ...p, id: pId, isCustom: true };
      const serialized = JSON.stringify(cleanPack);
      if (serialized.length > 400_000) continue;
      if (!existingPackIds.has(pId) || JSON.stringify(mergedPackMap.get(pId)) !== serialized) {
        mergedPackMap.set(pId, cleanPack);
        writeStmts.push(
          env.DB.prepare(
            `INSERT INTO custom_packs (profile_id, pack_id, pack_json, updated_at)
             VALUES (?, ?, ?, ?)
             ON CONFLICT(profile_id, pack_id) DO UPDATE SET
               pack_json = excluded.pack_json,
               updated_at = excluded.updated_at`
          ).bind(profileId, pId, serialized, now)
        );
      }
    }

    if (writeStmts.length > 0) {
      await runChunkedBatch(env.DB, writeStmts, 50);
    }

    return jsonResponse({
      ok: true,
      progress: {
        questions: mergedQuestions,
        sessions: mergedSessions,
        activity: serverState.progress.activity,
        goal: serverState.progress.goal,
      },
      customPacks: Array.from(mergedPackMap.values()),
      writesApplied: writeStmts.length,
      syncedAt: now,
    });
  } catch (err) {
    console.error(JSON.stringify({ event: "d1_sync_error", message: String(err?.message || err) }));
    return jsonResponse(
      { ok: false, error: "Cloud sync failed on the server. Your local progress is still safe." },
      500
    );
  }
}

const LIBRARY_COOKIE_NAME = "ree_lib_session";
const LIBRARY_COOKIE_TTL_SEC = 12 * 60 * 60;

const LIBRARY_MIME_TYPES = {
  ".pdf": "application/pdf",
  ".mp4": "video/mp4",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".js": "application/javascript; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

function getLibraryContentType(key) {
  const lower = String(key || "").toLowerCase();
  const dot = lower.lastIndexOf(".");
  if (dot === -1) return "application/octet-stream";
  return LIBRARY_MIME_TYPES[lower.slice(dot)] || "application/octet-stream";
}

function getLibraryAccessCode(env) {
  return String((env && (env.LIBRARY_ACCESS_CODE || env.ACCESS_CODE)) || "").trim();
}

function getLibrarySessionSecret(env) {
  const raw = String(
    (env && (env.LIBRARY_SESSION_SECRET || env.SESSION_SECRET || env.LIBRARY_ACCESS_CODE || env.ACCESS_CODE)) || ""
  ).trim();
  return raw ? `ree-library-session-v1::${raw}` : "";
}

async function signLibraryPayload(payload, secret) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function createLibrarySessionToken(secret) {
  const expMs = Date.now() + LIBRARY_COOKIE_TTL_SEC * 1000;
  const rnd = new Uint8Array(12);
  crypto.getRandomValues(rnd);
  const nonce = Array.from(rnd)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  const payload = `${expMs}.${nonce}`;
  const sig = await signLibraryPayload(payload, secret);
  return `${payload}.${sig}`;
}

async function verifyLibrarySessionToken(token, secret) {
  if (!token || !secret) return false;
  const parts = String(token).split(".");
  if (parts.length !== 3) return false;
  const [expStr, nonce, sig] = parts;
  const expMs = Number(expStr);
  if (!Number.isSafeInteger(expMs) || Date.now() >= expMs || !nonce || !sig) return false;
  const expected = await signLibraryPayload(`${expStr}.${nonce}`, secret);
  return constantTimeEqual(sig, expected);
}

function parseCookies(cookieHeader) {
  const out = Object.create(null);
  if (!cookieHeader) return out;
  for (const part of String(cookieHeader).split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const name = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (name) out[name] = val;
  }
  return out;
}

async function isLibraryAuthorized(request, env) {
  const requiredCode = getLibraryAccessCode(env);
  if (!requiredCode) return false;

  const xAccess = String(request.headers.get("X-Access-Code") || "").trim();
  if (xAccess && constantTimeEqual(xAccess, requiredCode)) return true;

  const authHeader = String(request.headers.get("Authorization") || "").trim();
  if (/^Bearer\s+/i.test(authHeader)) {
    const bearer = authHeader.replace(/^Bearer\s+/i, "").trim();
    if (bearer && constantTimeEqual(bearer, requiredCode)) return true;
  }

  const cookies = parseCookies(request.headers.get("Cookie"));
  const sessionToken = cookies[LIBRARY_COOKIE_NAME];
  if (sessionToken) {
    const secret = getLibrarySessionSecret(env);
    if (await verifyLibrarySessionToken(sessionToken, secret)) return true;
  }

  return false;
}

function sanitizeLibrarySubpath(rawSubpath) {
  const raw = String(rawSubpath || "");
  if (!raw || raw.includes("\0") || raw.includes("\\")) return null;
  let decoded;
  try {
    decoded = decodeURIComponent(raw);
  } catch (_) {
    return null;
  }
  if (!decoded || decoded.includes("\0") || decoded.includes("\\") || decoded.includes("..")) {
    return null;
  }
  const trimmed = decoded.replace(/^\/+/, "");
  if (!trimmed) return null;
  const segments = trimmed.split("/");
  for (const seg of segments) {
    if (!seg || seg === "." || seg === "..") return null;
  }
  return segments.join("/");
}

function parseByteRange(rangeHeader, totalSize) {
  if (!rangeHeader || !Number.isFinite(totalSize) || totalSize <= 0) return null;
  const match = /^bytes=(\d*)-(\d*)$/i.exec(String(rangeHeader).trim());
  if (!match) return { invalid: true };
  const [, startStr, endStr] = match;
  if (!startStr && !endStr) return { invalid: true };

  let start;
  let end;
  if (!startStr) {
    const suffix = Number(endStr);
    if (!Number.isSafeInteger(suffix) || suffix <= 0) return { invalid: true };
    start = Math.max(0, totalSize - suffix);
    end = totalSize - 1;
  } else {
    start = Number(startStr);
    end = endStr ? Math.min(Number(endStr), totalSize - 1) : totalSize - 1;
  }

  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || start > end || start >= totalSize) {
    return { invalid: true };
  }
  return { start, end, length: end - start + 1 };
}

async function handleLibraryAuth(request, env, url) {
  const requiredCode = getLibraryAccessCode(env);
  if (!requiredCode) {
    return jsonResponse(
      {
        ok: false,
        error: "Private library is not configured. Set ACCESS_CODE (or LIBRARY_ACCESS_CODE) secret and bind R2 bucket LIBRARY_BUCKET.",
      },
      503
    );
  }

  let provided = String(request.headers.get("X-Access-Code") || "").trim();
  if (!provided) {
    try {
      const raw = await request.text();
      if (raw) {
        const body = JSON.parse(raw);
        provided = String(body?.accessCode ?? body?.code ?? body?.passphrase ?? "").trim();
      }
    } catch (_) {
      return jsonResponse({ ok: false, error: "Invalid JSON request body." }, 400);
    }
  }

  if (!provided || !constantTimeEqual(provided, requiredCode)) {
    return jsonResponse({ ok: false, error: "Invalid access code." }, 401);
  }

  const secret = getLibrarySessionSecret(env);
  const token = await createLibrarySessionToken(secret);
  const secureFlag = url.protocol === "https:" ? "; Secure" : "";
  const cookie = `${LIBRARY_COOKIE_NAME}=${token}; HttpOnly; SameSite=Strict; Path=/api/library; Max-Age=${LIBRARY_COOKIE_TTL_SEC}${secureFlag}`;

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Set-Cookie": cookie,
    },
  });
}

async function handleLibraryObject(request, env, objectKey) {
  if (!(await isLibraryAuthorized(request, env))) {
    return jsonResponse({ ok: false, error: "Authentication required for private library." }, 401);
  }

  if (!env || !env.LIBRARY_BUCKET || typeof env.LIBRARY_BUCKET.get !== "function") {
    return jsonResponse(
      {
        ok: false,
        error: "Cloudflare R2 binding 'LIBRARY_BUCKET' is not configured. Bind R2 bucket 'LIBRARY_BUCKET' and set secret 'ACCESS_CODE' to serve the private library.",
      },
      503
    );
  }

  const rangeHeader = request.headers.get("Range");
  const contentType = getLibraryContentType(objectKey);

  if (rangeHeader) {
    let totalSize = null;
    if (typeof env.LIBRARY_BUCKET.head === "function") {
      const headObj = await env.LIBRARY_BUCKET.head(objectKey);
      if (!headObj) return jsonResponse({ ok: false, error: "Library object not found." }, 404);
      totalSize = Number(headObj.size);
    } else {
      const fullObj = await env.LIBRARY_BUCKET.get(objectKey);
      if (!fullObj) return jsonResponse({ ok: false, error: "Library object not found." }, 404);
      totalSize = Number(fullObj.size);
    }

    const parsed = parseByteRange(rangeHeader, totalSize);
    if (parsed?.invalid) {
      return new Response(null, {
        status: 416,
        headers: {
          "Content-Range": `bytes */${totalSize}`,
          "Accept-Ranges": "bytes",
        },
      });
    }

    if (parsed) {
      const rangedObj = await env.LIBRARY_BUCKET.get(objectKey, {
        range: { offset: parsed.start, length: parsed.length },
      });
      if (!rangedObj) return jsonResponse({ ok: false, error: "Library object not found." }, 404);
      return new Response(rangedObj.body, {
        status: 206,
        headers: {
          "Content-Type": contentType,
          "Accept-Ranges": "bytes",
          "Content-Range": `bytes ${parsed.start}-${parsed.end}/${totalSize}`,
          "Content-Length": String(parsed.length),
          "Cache-Control": "private, no-store",
        },
      });
    }
  }

  const obj = await env.LIBRARY_BUCKET.get(objectKey);
  if (!obj) {
    return jsonResponse({ ok: false, error: "Library object not found." }, 404);
  }

  const headers = {
    "Content-Type": contentType,
    "Accept-Ranges": "bytes",
    "Cache-Control": "private, no-store",
  };
  if (Number.isFinite(obj.size)) {
    headers["Content-Length"] = String(obj.size);
  }

  return new Response(request.method === "HEAD" ? null : obj.body, {
    status: 200,
    headers,
  });
}

async function handleTtsStatus(env) {
  if (!env || !env.AUDIO_BUCKET || typeof env.AUDIO_BUCKET.get !== "function") {
    return jsonResponse({ ok: true, available: false, mode: "cloudflare-r2-unbound", engine: "none" });
  }
  if (!env.DB || typeof env.DB.prepare !== "function") {
    return jsonResponse({
      ok: true,
      available: false,
      mode: "cloudflare-r2-no-db",
      engine: "none",
      error: "D1 database required to enforce free-tier R2 cap.",
    });
  }
  const usage = await readR2Usage(env.DB);
  return jsonResponse({
    ok: true,
    available: true,
    mode: "cloudflare-r2-cache",
    engine: "kokoro-r2-cache",
    defaultVoice: "af_heart",
    defaultMathMode: "skip",
    voices: ["af_heart", "af_bella", "am_michael", "bm_george"],
    caps: { ...R2_FREE_CAPS },
    usage,
  });
}

async function handleTtsClip(request, env, ctx, clipSegment) {
  const match = TTS_CLIP_HASH_RE.exec(String(clipSegment || ""));
  if (!match) {
    return jsonResponse({ ok: false, error: "Only cached MP3 audio clips are allowed." }, 400);
  }
  if (!env || !env.AUDIO_BUCKET || typeof env.AUDIO_BUCKET.get !== "function" || !env.DB || typeof env.DB.prepare !== "function") {
    return jsonResponse({ ok: false, error: "Audio bucket or D1 cap database is not bound." }, 503);
  }

  const hash = match[1];
  const edgeCache = globalThis.caches?.default;
  const cacheKey = new Request(`https://tts-cache.internal/v2/${hash}.mp3`, { method: "GET" });

  if (request.method === "GET" && edgeCache) {
    const cached = await edgeCache.match(cacheKey);
    if (cached) {
      const headers = new Headers(cached.headers);
      headers.set("X-TTS-Cache", "edge-hit");
      return new Response(cached.body, { status: cached.status, headers });
    }
  }

  const quota = await consumeR2ClassBQuota(env.DB);
  if (!quota.allowed) {
    return jsonResponse(
      {
        ok: false,
        error: "R2 free-tier safety cap reached. Audio will use browser fallback until quota resets.",
        caps: R2_FREE_CAPS,
        usage: { day: quota.day, dayReads: quota.dayReads, month: quota.month, monthReads: quota.monthReads },
      },
      429
    );
  }

  const obj = await env.AUDIO_BUCKET.get(`tts_cache/${hash}.mp3`);
  if (!obj) {
    return jsonResponse({ ok: false, error: "Audio clip not uploaded yet." }, 404);
  }

  const headers = {
    "Content-Type": "audio/mpeg",
    "Cache-Control": "public, max-age=31536000, immutable",
    "X-TTS-Cache": "r2-hit",
  };
  if (Number.isFinite(obj.size)) {
    headers["Content-Length"] = String(obj.size);
  }

  const res = new Response(request.method === "HEAD" ? null : obj.body, { status: 200, headers });
  if (request.method === "GET" && edgeCache) {
    const putPromise = edgeCache.put(cacheKey, res.clone());
    if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(putPromise);
    else await putPromise;
  }
  return res;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/private_library" || url.pathname.startsWith("/private_library/")) {
      return jsonResponse({ ok: false, error: "Not found." }, 404);
    }

    if (url.pathname === "/api/health") {
      if (request.method === "GET") return handleHealth(env);
      return jsonResponse({ ok: false, error: "Method not allowed." }, 405);
    }

    if (url.pathname === "/api/sync") {
      if (request.method === "POST") return handleSync(request, env);
      return jsonResponse({ ok: false, error: "Method not allowed." }, 405);
    }

    if (url.pathname === "/api/tts/status") {
      if (request.method === "GET") return handleTtsStatus(env);
      return jsonResponse({ ok: false, error: "Method not allowed." }, 405);
    }

    if (url.pathname.startsWith("/api/tts/clip/")) {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return jsonResponse({ ok: false, error: "Method not allowed." }, 405);
      }
      return handleTtsClip(request, env, ctx, url.pathname.slice("/api/tts/clip/".length));
    }

    if (url.pathname === "/api/library/auth") {
      if (request.method === "POST") return handleLibraryAuth(request, env, url);
      return jsonResponse({ ok: false, error: "Method not allowed." }, 405);
    }

    if (url.pathname === "/api/library/catalog") {
      if (request.method === "GET" || request.method === "HEAD") {
        return handleLibraryObject(request, env, "catalog.json");
      }
      return jsonResponse({ ok: false, error: "Method not allowed." }, 405);
    }

    if (url.pathname.startsWith("/api/library/file/")) {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return jsonResponse({ ok: false, error: "Method not allowed." }, 405);
      }
      const subpath = sanitizeLibrarySubpath(url.pathname.slice("/api/library/file/".length));
      if (!subpath) {
        return jsonResponse({ ok: false, error: "Invalid file path." }, 400);
      }
      return handleLibraryObject(request, env, subpath);
    }

    if (env && env.ASSETS && typeof env.ASSETS.fetch === "function") {
      return env.ASSETS.fetch(request);
    }

    return new Response("Not found", { status: 404 });
  },
};
