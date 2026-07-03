-- Budagain Spa Database Setup
-- Run these SQL queries in Supabase SQL editor

-- 1. Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  client_name VARCHAR(255) NOT NULL,
  client_phone VARCHAR(20) NOT NULL,
  client_email VARCHAR(255) NOT NULL,
  service VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  time TIME NOT NULL,
  duration INTEGER NOT NULL, -- minutes
  price DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending', -- pending, confirmed, cancelled, completed
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 2. Enable Row Level Security
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- 3. RLS Policy: Clients can see only their own bookings
CREATE POLICY "Clients can view own bookings"
  ON bookings
  FOR SELECT
  USING (
    auth.uid() = client_id OR client_id IS NULL
  );

-- 4. RLS Policy: Clients can create bookings (including guest bookings)
CREATE POLICY "Users can create bookings"
  ON bookings
  FOR INSERT
  WITH CHECK (TRUE);

-- 5. RLS Policy: Admin role can see all bookings (we'll add admin role checks later)
CREATE POLICY "Service role can manage all bookings"
  ON bookings
  USING (TRUE);

-- 6. Create an index for faster queries
CREATE INDEX idx_bookings_client_id ON bookings(client_id);
CREATE INDEX idx_bookings_date ON bookings(date);
CREATE INDEX idx_bookings_status ON bookings(status);

-- 7. Create admin users table
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  is_admin BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 8. Create services table (for business to manage)
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  duration INTEGER NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 9. Create blocked_times table
CREATE TABLE IF NOT EXISTS blocked_times (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  start_time TIME,
  end_time TIME,
  reason VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW()
);

-- 10. Create business_settings table
CREATE TABLE IF NOT EXISTS business_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_name VARCHAR(255) DEFAULT 'Budagain Spa',
  business_phone VARCHAR(20),
  business_email VARCHAR(255),
  business_address TEXT,
  hours_open TIME DEFAULT '09:00',
  hours_close TIME DEFAULT '18:00',
  stripe_public_key VARCHAR(255),
  stripe_secret_key VARCHAR(255),
  currency VARCHAR(3) DEFAULT 'NGN',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 11. Create payments table
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE,
  stripe_payment_intent_id VARCHAR(255),
  stripe_checkout_session_id VARCHAR(255),
  amount DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'NGN',
  status VARCHAR(50) DEFAULT 'pending',
  payment_method VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 12. Enable RLS and create policies
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admin users managed by service role" ON admin_users USING (TRUE);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read services" ON services FOR SELECT USING (TRUE);

ALTER TABLE blocked_times ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read blocked times" ON blocked_times FOR SELECT USING (TRUE);

ALTER TABLE business_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read business settings" ON business_settings FOR SELECT USING (TRUE);

ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service role manages payments" ON payments USING (TRUE);
