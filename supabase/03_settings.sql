-- Settings table for global configuration
CREATE TABLE IF NOT EXISTS settings (
  id VARCHAR PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Public read access for settings" ON settings
  FOR SELECT USING (true);

-- Allow admin full access
CREATE POLICY "Admin full access for settings" ON settings
  FOR ALL USING (auth.role() = 'authenticated');

-- Insert default exchange rates
INSERT INTO settings (id, value) 
VALUES ('exchange_rates', '{"USD_TO_UZS": 12600, "USD_TO_RUB": 90}')
ON CONFLICT (id) DO NOTHING;
