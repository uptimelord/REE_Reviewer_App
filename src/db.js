// Shared Cloudflare D1 (SQLite) helpers for REE Mastery Studio Worker.

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS profiles (
    profile_id TEXT PRIMARY KEY,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS question_progress (
    profile_id TEXT NOT NULL,
    question_id TEXT NOT NULL,
    attempts INTEGER NOT NULL DEFAULT 0,
    correct INTEGER NOT NULL DEFAULT 0,
    last_correct INTEGER NOT NULL DEFAULT 0,
    last_choice INTEGER,
    last_seen TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    PRIMARY KEY (profile_id, question_id)
  )`,
  `CREATE INDEX IF NOT EXISTS idx_qprog_profile ON question_progress (profile_id)`,
  `CREATE TABLE IF NOT EXISTS exam_sessions (
    id TEXT PRIMARY KEY,
    profile_id TEXT NOT NULL,
    date TEXT NOT NULL,
    pack_id TEXT NOT NULL,
    pack_title TEXT NOT NULL,
    mode TEXT NOT NULL,
    score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    duration_sec INTEGER NOT NULL DEFAULT 0,
    items_json TEXT,
    created_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_sessions_profile_date ON exam_sessions (profile_id, date DESC)`,
  `CREATE TABLE IF NOT EXISTS custom_packs (
    profile_id TEXT NOT NULL,
    pack_id TEXT NOT NULL,
    pack_json TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    PRIMARY KEY (profile_id, pack_id)
  )`,
  `CREATE TABLE IF NOT EXISTS practice_activity (
    profile_id TEXT NOT NULL,
    day TEXT NOT NULL,
    question_id TEXT NOT NULL,
    first_at INTEGER NOT NULL,
    first_correct INTEGER,
    PRIMARY KEY (profile_id, day, question_id)
  )`,
  `CREATE TABLE IF NOT EXISTS mastery_goals (
    profile_id TEXT PRIMARY KEY,
    percent REAL NOT NULL,
    updated_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS r2_usage_caps (
    period_key TEXT PRIMARY KEY,
    period_type TEXT NOT NULL,
    class_b_ops INTEGER NOT NULL DEFAULT 0,
    bytes_served INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL
  )`,
];

let schemaBootstrapped = false;

export function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export async function ensureSchema(db) {
  if (schemaBootstrapped) return;
  const stmts = SCHEMA_STATEMENTS.map((sql) => db.prepare(sql));
  await db.batch(stmts);
  schemaBootstrapped = true;
}

export function resetSchemaCacheForTests() {
  schemaBootstrapped = false;
}

export async function sha256Hex(input) {
  const bytes = new TextEncoder().encode(input);
  const hashBuf = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hashBuf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function deriveProfileId(syncKey) {
  const clean = String(syncKey || "").trim();
  return sha256Hex(`ree-mastery-studio-v1::${clean}`);
}

export function constantTimeEqual(a, b) {
  const s1 = String(a || "");
  const s2 = String(b || "");
  const len = Math.max(s1.length, s2.length);
  let diff = s1.length ^ s2.length;
  for (let i = 0; i < len; i++) {
    diff |= (s1.charCodeAt(i) || 0) ^ (s2.charCodeAt(i) || 0);
  }
  return diff === 0;
}

export function sessionDedupeKey(sess) {
  if (sess && sess.id) return String(sess.id);
  const d = String(sess?.date || "").slice(0, 19);
  return `${d}|${sess?.packId || ""}|${sess?.score ?? 0}|${sess?.total ?? 0}|${sess?.mode || ""}`;
}

export function normalizeQuestionRecord(rec) {
  if (!rec || typeof rec !== "object") return null;
  const attempts = Math.max(0, Math.min(100000, Math.trunc(Number(rec.attempts) || 0)));
  const correct = Math.max(0, Math.min(attempts, Math.trunc(Number(rec.correct) || 0)));
  const lastCorrect = Boolean(rec.lastCorrect);
  const lastChoice =
    rec.lastChoice === null || rec.lastChoice === undefined
      ? null
      : Math.trunc(Number(rec.lastChoice));
  const lastSeen =
    typeof rec.lastSeen === "string" && rec.lastSeen.length >= 10
      ? rec.lastSeen.slice(0, 40)
      : new Date().toISOString();
  return {
    attempts,
    correct,
    lastCorrect,
    lastChoice: Number.isFinite(lastChoice) ? lastChoice : null,
    lastSeen,
  };
}

export function normalizeSession(sess) {
  if (!sess || typeof sess !== "object") return null;
  const total = Math.max(1, Math.min(5000, Math.trunc(Number(sess.total) || 0)));
  const score = Math.max(0, Math.min(total, Math.trunc(Number(sess.score) || 0)));
  const durationSec = Math.max(0, Math.min(86400, Math.trunc(Number(sess.durationSec) || 0)));
  const date =
    typeof sess.date === "string" && sess.date.length >= 10
      ? sess.date.slice(0, 40)
      : new Date().toISOString();
  const packId = String(sess.packId || "drill").slice(0, 120);
  const packTitle = String(sess.packTitle || "Practice Session").slice(0, 200);
  const mode = sess.mode === "exam" ? "exam" : "tutor";
  const id = String(sess.id || sessionDedupeKey({ date, packId, score, total, mode })).slice(0, 120);

  let items = null;
  if (Array.isArray(sess.items) && sess.items.length > 0 && sess.items.length <= 500) {
    items = sess.items
      .filter((it) => it && typeof it.id === "string")
      .map((it) => ({
        id: String(it.id).slice(0, 120),
        choice:
          it.choice === null || it.choice === undefined
            ? null
            : Math.trunc(Number(it.choice)),
        correct: Boolean(it.correct),
      }));
  }

  return { id, date, packId, packTitle, mode, score, total, durationSec, items };
}

export function mergeQuestionMaps(serverMap, clientMap) {
  const merged = { ...serverMap };
  for (const [qId, rawClient] of Object.entries(clientMap || {})) {
    if (!qId || qId.length > 120) continue;
    const c = normalizeQuestionRecord(rawClient);
    if (!c || c.attempts === 0) continue;
    const s = merged[qId];
    if (!s) {
      merged[qId] = c;
      continue;
    }
    const cTime = Date.parse(c.lastSeen) || 0;
    const sTime = Date.parse(s.lastSeen) || 0;
    const clientNewer = cTime > sTime || (cTime === sTime && c.attempts >= s.attempts);
    const maxAttempts = Math.max(s.attempts, c.attempts);
    const maxCorrect = Math.min(maxAttempts, Math.max(s.correct, c.correct));
    merged[qId] = {
      attempts: maxAttempts,
      correct: maxCorrect,
      lastCorrect: clientNewer ? c.lastCorrect : s.lastCorrect,
      lastChoice: clientNewer ? c.lastChoice : s.lastChoice,
      lastSeen: clientNewer ? c.lastSeen : s.lastSeen,
    };
  }
  return merged;
}

export function mergeSessions(serverSessions, clientSessions, limit = 100) {
  const byKey = new Map();
  const add = (raw) => {
    const s = normalizeSession(raw);
    if (!s) return;
    const key = sessionDedupeKey(s);
    const prev = byKey.get(key);
    if (!prev || (!prev.items && s.items)) {
      byKey.set(key, s);
    }
  };
  for (const s of serverSessions || []) add(s);
  for (const s of clientSessions || []) add(s);

  return Array.from(byKey.values())
    .sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0))
    .slice(0, limit);
}

export async function runChunkedBatch(db, statements, chunkSize = 50) {
  for (let i = 0; i < statements.length; i += chunkSize) {
    await db.batch(statements.slice(i, i + chunkSize));
  }
}
