CREATE TABLE IF NOT EXISTS r2_usage_caps (
  period_key TEXT PRIMARY KEY,
  period_type TEXT NOT NULL,
  class_b_ops INTEGER NOT NULL DEFAULT 0,
  bytes_served INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);
