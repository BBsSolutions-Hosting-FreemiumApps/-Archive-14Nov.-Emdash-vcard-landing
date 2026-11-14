-- EmDash will create its own content tables
-- This schema is for the orders database (separate from EmDash content DB)

-- Orders table for form submissions
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  package_type TEXT NOT NULL,
  domain_name TEXT,
  domain_provider TEXT,
  use_existing_domain BOOLEAN DEFAULT FALSE,
  accept_terms BOOLEAN DEFAULT FALSE,
  accept_privacy BOOLEAN DEFAULT FALSE,
  message TEXT,
  setup_fee DECIMAL(10,2) DEFAULT 35.00,
  monthly_fee_year1 DECIMAL(10,2) DEFAULT 3.50,
  monthly_fee_after_year1 DECIMAL(10,2) DEFAULT 2.25,
  total_first_year DECIMAL(10,2) GENERATED ALWAYS AS (setup_fee + (monthly_fee_year1 * 12)) STORED,
  status TEXT DEFAULT 'pending',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_orders_email ON orders(email);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);
