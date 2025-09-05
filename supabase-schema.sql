-- RightGuard Database Schema
-- This file contains the SQL schema for the RightGuard application

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE users (
    user_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    farcaster_profile_id TEXT,
    eth_address TEXT,
    trusted_contacts TEXT[] DEFAULT '{}',
    preferred_language TEXT DEFAULT 'en' CHECK (preferred_language IN ('en', 'es')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- State law guides table
CREATE TABLE state_law_guides (
    state TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    summary TEXT NOT NULL,
    rights TEXT[] NOT NULL,
    do_nots TEXT[] NOT NULL,
    script_options JSONB DEFAULT '[]',
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Interaction logs table
CREATE TABLE interaction_logs (
    log_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    location JSONB,
    recording_url TEXT,
    shared_card_url TEXT,
    notes TEXT,
    state TEXT
);

-- Indexes for better performance
CREATE INDEX idx_users_farcaster_profile_id ON users(farcaster_profile_id);
CREATE INDEX idx_users_eth_address ON users(eth_address);
CREATE INDEX idx_interaction_logs_user_id ON interaction_logs(user_id);
CREATE INDEX idx_interaction_logs_timestamp ON interaction_logs(timestamp);
CREATE INDEX idx_state_law_guides_state ON state_law_guides(state);

-- Row Level Security (RLS) policies
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE interaction_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE state_law_guides ENABLE ROW LEVEL SECURITY;

-- Users can only access their own data
CREATE POLICY "Users can view own profile" ON users
    FOR SELECT USING (user_id = auth.uid()::uuid);

CREATE POLICY "Users can update own profile" ON users
    FOR UPDATE USING (user_id = auth.uid()::uuid);

CREATE POLICY "Users can insert own profile" ON users
    FOR INSERT WITH CHECK (user_id = auth.uid()::uuid);

-- Users can only access their own interaction logs
CREATE POLICY "Users can view own interaction logs" ON interaction_logs
    FOR SELECT USING (user_id = auth.uid()::uuid);

CREATE POLICY "Users can insert own interaction logs" ON interaction_logs
    FOR INSERT WITH CHECK (user_id = auth.uid()::uuid);

CREATE POLICY "Users can update own interaction logs" ON interaction_logs
    FOR UPDATE USING (user_id = auth.uid()::uuid);

CREATE POLICY "Users can delete own interaction logs" ON interaction_logs
    FOR DELETE USING (user_id = auth.uid()::uuid);

-- State law guides are publicly readable
CREATE POLICY "State law guides are publicly readable" ON state_law_guides
    FOR SELECT TO public USING (true);

-- Only authenticated users can create/update state law guides
CREATE POLICY "Authenticated users can manage state law guides" ON state_law_guides
    FOR ALL TO authenticated USING (true);

-- Functions for updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Sample data for state law guides
INSERT INTO state_law_guides (state, title, summary, rights, do_nots, script_options) VALUES
('CA', 'California Police Interaction Rights', 
 'California provides strong constitutional protections during police encounters. You have the right to remain silent, refuse searches without a warrant, and record police interactions in public spaces.',
 ARRAY[
   'You have the right to remain silent and not answer questions',
   'You can refuse consent to search your person, vehicle, or home without a warrant',
   'You have the right to record police interactions in public spaces',
   'You can ask if you are free to leave',
   'You have the right to an attorney if arrested',
   'You cannot be detained without reasonable suspicion',
   'You have the right to know why you are being stopped'
 ],
 ARRAY[
   'Do not physically resist, even if you believe the stop is unlawful',
   'Do not consent to searches if you do not want to be searched',
   'Do not lie or provide false information',
   'Do not run away or make sudden movements',
   'Do not argue or become confrontational',
   'Do not touch the officer or their equipment',
   'Do not volunteer information beyond what is legally required'
 ],
 '[
   {"scenario": "Traffic Stop", "script": "Officer, I am exercising my right to remain silent. I do not consent to any searches. Am I free to go?", "language": "en"},
   {"scenario": "Traffic Stop", "script": "Oficial, estoy ejerciendo mi derecho a permanecer en silencio. No consiento a ningún registro. ¿Soy libre de irme?", "language": "es"},
   {"scenario": "Street Encounter", "script": "I am exercising my right to remain silent. I do not consent to any searches. Am I being detained or am I free to go?", "language": "en"},
   {"scenario": "Street Encounter", "script": "Estoy ejerciendo mi derecho a permanecer en silencio. No consiento a ningún registro. ¿Estoy detenido o soy libre de irme?", "language": "es"}
 ]'::jsonb),

('NY', 'New York Police Interaction Rights',
 'New York law provides constitutional protections during police encounters. You have fundamental rights including the right to remain silent and refuse searches without proper legal justification.',
 ARRAY[
   'You have the right to remain silent',
   'You can refuse consent to search without a warrant',
   'You have the right to record police in public',
   'You can ask if you are free to leave',
   'You have the right to an attorney',
   'You cannot be stopped without reasonable suspicion',
   'You have the right to know the reason for the stop'
 ],
 ARRAY[
   'Do not physically resist arrest',
   'Do not consent to searches you do not want',
   'Do not provide false information',
   'Do not run or make sudden movements',
   'Do not argue with officers',
   'Do not touch officers or their equipment',
   'Do not volunteer unnecessary information'
 ],
 '[
   {"scenario": "Traffic Stop", "script": "I am exercising my right to remain silent. I do not consent to searches. Am I free to go?", "language": "en"},
   {"scenario": "Traffic Stop", "script": "Estoy ejerciendo mi derecho a permanecer en silencio. No consiento registros. ¿Puedo irme?", "language": "es"}
 ]'::jsonb),

('TX', 'Texas Police Interaction Rights',
 'Texas law upholds constitutional rights during police encounters. You have the right to remain silent, refuse searches, and record police interactions while maintaining respectful compliance with lawful orders.',
 ARRAY[
   'You have the right to remain silent',
   'You can refuse consent to search without a warrant',
   'You have the right to record police interactions',
   'You can ask if you are free to leave',
   'You have the right to an attorney if arrested',
   'You cannot be detained without reasonable suspicion',
   'You have the right to know why you are being stopped'
 ],
 ARRAY[
   'Do not physically resist, even if the stop seems unlawful',
   'Do not consent to searches if you prefer not to be searched',
   'Do not lie or provide false identification',
   'Do not run away or make sudden movements',
   'Do not argue or become confrontational',
   'Do not touch the officer',
   'Do not volunteer information beyond legal requirements'
 ],
 '[
   {"scenario": "Traffic Stop", "script": "Officer, I am exercising my right to remain silent. I do not consent to any searches. Am I free to go?", "language": "en"},
   {"scenario": "Traffic Stop", "script": "Oficial, estoy ejerciendo mi derecho a permanecer callado. No consiento ningún registro. ¿Puedo irme?", "language": "es"}
 ]'::jsonb);

-- Comments for documentation
COMMENT ON TABLE users IS 'User profiles with authentication and preference data';
COMMENT ON TABLE state_law_guides IS 'State-specific legal rights information and interaction scripts';
COMMENT ON TABLE interaction_logs IS 'Records of police interactions with metadata and recordings';

COMMENT ON COLUMN users.user_id IS 'Primary key, matches Privy user ID';
COMMENT ON COLUMN users.farcaster_profile_id IS 'Farcaster profile identifier from Privy';
COMMENT ON COLUMN users.eth_address IS 'Ethereum wallet address from Privy';
COMMENT ON COLUMN users.trusted_contacts IS 'Array of emergency contact identifiers';
COMMENT ON COLUMN users.preferred_language IS 'User language preference (en/es)';

COMMENT ON COLUMN state_law_guides.state IS 'Two-letter state code (e.g., CA, NY, TX)';
COMMENT ON COLUMN state_law_guides.script_options IS 'JSON array of interaction scripts with scenarios and languages';

COMMENT ON COLUMN interaction_logs.location IS 'JSON object with lat/lon coordinates';
COMMENT ON COLUMN interaction_logs.recording_url IS 'URL to stored audio/video recording';
COMMENT ON COLUMN interaction_logs.shared_card_url IS 'URL to generated shareable summary card';
