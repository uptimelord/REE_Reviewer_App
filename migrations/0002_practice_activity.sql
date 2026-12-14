-- Also installed automatically by ensureSchema for existing reviewer profiles.
CREATE TABLE IF NOT EXISTS practice_activity (
  profile_id TEXT NOT NULL,
  day TEXT NOT NULL,
  question_id TEXT NOT NULL,
  first_at INTEGER NOT NULL,
  first_correct INTEGER,
  PRIMARY KEY (profile_id, day, question_id)
);

CREATE TABLE IF NOT EXISTS mastery_goals (
  profile_id TEXT PRIMARY KEY,
  percent REAL NOT NULL,
  updated_at INTEGER NOT NULL
);
