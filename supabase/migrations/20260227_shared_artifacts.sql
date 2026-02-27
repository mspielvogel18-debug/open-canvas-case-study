CREATE TABLE shared_artifacts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  artifact_snapshot JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE shared_artifacts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read shared artifacts"
  ON shared_artifacts FOR SELECT
  USING (true);

CREATE POLICY "Users can create their own shares"
  ON shared_artifacts FOR INSERT
  WITH CHECK (auth.uid() = user_id);
