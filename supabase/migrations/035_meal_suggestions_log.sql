CREATE TABLE IF NOT EXISTS meal_suggestions_log (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  meal_id TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'tonight',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_suggestions_log_user_recent 
  ON meal_suggestions_log(user_id, created_at DESC);

-- Auto-cleanup old entries (older than 30 days)
-- Can be done via cron or DB trigger

ALTER TABLE meal_suggestions_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own suggestions"
  ON meal_suggestions_log FOR SELECT
  USING (user_id = auth.uid()::text);

CREATE POLICY "Service role full access"
  ON meal_suggestions_log FOR ALL
  USING (true)
  WITH CHECK (true);
