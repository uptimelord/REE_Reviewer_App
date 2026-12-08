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

async function handleHealth(env) {
  const dbBound = Boolean(env && env.DB && typeof env.DB.prepare === "function");
  const accessCodeRequired = Boolean(env && env.ACCESS_CODE);

  if (!dbBound) {
    return jsonResponse({
      ok: true,
      mode: "cloudflare-workers-static",
      dbBound: false,
      accessCodeRequired,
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
    });
  } catch (err) {
    console.error(JSON.stringify({ event: "d1_health_error", message: String(err?.message || err) }));
    return jsonResponse(
      {
        ok: false,
        mode: "cloudflare-d1-sqlite",
        dbBound: true,
        accessCodeRequired,
        error: "Could not reach the D1 SQLite database.",
      },
      503
    );
  }
}

async function readProfileState(db, profileId) {
  const [qRes, sRes, pRes] = await Promise.all([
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

  return { progress: { questions, sessions }, customPacks };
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

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      if (request.method === "GET") return handleHealth(env);
      return jsonResponse({ ok: false, error: "Method not allowed." }, 405);
    }

    if (url.pathname === "/api/sync") {
      if (request.method === "POST") return handleSync(request, env);
      return jsonResponse({ ok: false, error: "Method not allowed." }, 405);
    }

    if (env && env.ASSETS && typeof env.ASSETS.fetch === "function") {
      return env.ASSETS.fetch(request);
    }

    return new Response("Not found", { status: 404 });
  },
};
