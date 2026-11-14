-- Cloudflare D1 Database Schema for vCard Order Management

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    
    -- Customer information
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    
    -- Order details
    package_type TEXT NOT NULL DEFAULT 'standard',
    domain_name TEXT,
    custom_domain BOOLEAN NOT NULL DEFAULT FALSE,
    
    -- Additional options
    color_scheme TEXT DEFAULT 'dark',
    include_analytics BOOLEAN NOT NULL DEFAULT FALSE,
    custom_icons BOOLEAN NOT NULL DEFAULT FALSE,
    
    -- Message
    message TEXT,
    
    -- Status
    status TEXT NOT NULL DEFAULT 'pending',
    
    -- Pricing
    setup_fee DECIMAL(10,2) NOT NULL DEFAULT 35.00,
    first_year_monthly DECIMAL(10,2) NOT NULL DEFAULT 3.50,
    subsequent_year_monthly DECIMAL(10,2) NOT NULL DEFAULT 2.25,
    total_first_year DECIMAL(10,2) NOT NULL DEFAULT 79.00,
    
    -- Timestamps
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%d %H:%M:%S', 'now')),
    updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%d %H:%M:%S', 'now'))
);

-- Create index for email lookup
CREATE INDEX IF NOT EXISTS idx_orders_email ON orders(email);

-- Create index for status
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);

-- Create index for creation date
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);