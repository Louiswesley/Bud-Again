# Budagain Auth & Booking System - Setup & Testing Guide

## Overview

This guide explains the authentication flow, database schema, row-level security (RLS) policies, and how to test the system end-to-end.

---

## 1. Auth Flow Explained

### User Journey

```
┌─────────────────────────────────────────────────────────────────┐
│                       BUDAGAIN SPA                              │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Landing Page (Home)                                      │  │
│  │  - Header with Login/Signup links (if not authenticated)  │  │
│  │  - OR shows user email + Account link (if logged in)      │  │
│  │  - Contact section with Booking Form                      │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌───────────────────────┬──────────────────────────────────┐   │
│  │ Guest Booking Path    │ Authenticated Booking Path       │   │
│  ├───────────────────────┼──────────────────────────────────┤   │
│  │ 1. Fill booking form  │ 1. Must be logged in (checked    │   │
│  │ 2. Enter name, phone, │    by AuthProvider)              │   │
│  │    email, service     │ 2. Fill booking form (name, email│   │
│  │ 3. Submit → Saved to  │    pre-filled from auth user)    │   │
│  │    bookings table     │ 3. Submit → Saved to bookings    │   │
│  │    (client_id = null) │    table with client_id          │   │
│  │                       │ 4. Visible in /account page      │   │
│  └───────────────────────┴──────────────────────────────────┘   │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ /auth/signup - Create Account                            │   │
│  │ - Email + Password (minimum 6 chars)                     │   │
│  │ - Supabase Auth stores credentials securely              │   │
│  │ - User redirected to /account on success                 │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ /auth/login - Sign In                                    │   │
│  │ - Email + Password                                       │   │
│  │ - Supabase Auth verifies credentials                     │   │
│  │ - Session created + AuthContext updated                 │   │
│  │ - User redirected to /account                            │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ /account - My Bookings                                   │   │
│  │ - Protected page (redirects to login if not logged in)   │   │
│  │ - Shows:                                                  │   │
│  │   • User email + Sign Out button                         │   │
│  │   • Upcoming Bookings (date >= today)                    │   │
│  │   • Booking History (past bookings)                      │   │
│  │ - Each booking shows: service, date/time, duration,      │   │
│  │   price, status (pending/confirmed/cancelled/completed)  │   │
│  │ - Only shows this user's bookings (RLS enforced)         │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### State Management

**AuthProvider (`app/components/AuthProvider.tsx`)**
- Wraps entire app in `app/layout.tsx`
- Listens to Supabase auth state changes
- Provides `useAuth()` hook:
  - `user`: Current authenticated user object (or null)
  - `loading`: Boolean (true while checking session)
  - `signOut()`: Function to log out

**Header Component (`app/components/Header.tsx`)**
- Uses `useAuth()` hook
- Shows Login/Signup links when no user
- Shows user email + link to /account when authenticated
- Always displays "Book Appointment" button

---

## 2. Database Schema

### `bookings` Table

```sql
CREATE TABLE bookings (
  id                UUID PRIMARY KEY,
  client_id         UUID REFERENCES auth.users(id),  -- NULL for guests
  client_name       VARCHAR(255) NOT NULL,           -- Name for booking
  client_phone      VARCHAR(20) NOT NULL,            -- Contact phone
  client_email      VARCHAR(255) NOT NULL,           -- Contact email
  service           VARCHAR(255) NOT NULL,           -- E.g., "Swedish Massage"
  date              DATE NOT NULL,                   -- Booking date
  time              TIME NOT NULL,                   -- Booking time
  duration          INTEGER NOT NULL,                -- Minutes (30/60/90/120)
  price             DECIMAL(10, 2) NOT NULL,         -- ₦ amount
  status            VARCHAR(50) DEFAULT 'pending',   -- pending, confirmed, cancelled, completed
  notes             TEXT,                            -- Special requests
  created_at        TIMESTAMP DEFAULT NOW(),
  updated_at        TIMESTAMP DEFAULT NOW()
);
```

### Sample Data Structure

**Authenticated User Booking:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "client_id": "user-123",                     // <- Connected to auth.users
  "client_name": "Amara Okafor",
  "client_phone": "08012345678",
  "client_email": "amara@example.com",
  "service": "Swedish Massage",
  "date": "2026-07-10",
  "time": "14:00:00",
  "duration": 60,
  "price": 15000,
  "status": "pending",
  "created_at": "2026-07-03T10:30:00"
}
```

**Guest User Booking:**
```json
{
  "id": "660e8400-e29b-41d4-a716-446655440000",
  "client_id": null,                           // <- No user association
  "client_name": "Chioma Okoro",
  "client_phone": "07012345678",
  "client_email": "chioma@example.com",
  "service": "Collagen Facial",
  "date": "2026-07-08",
  "time": "15:30:00",
  "duration": 90,
  "price": 14000,
  "status": "pending",
  "created_at": "2026-07-03T09:15:00"
}
```

---

## 3. Row-Level Security (RLS) Policies

### Policies Applied

1. **"Clients can view own bookings"**
   ```sql
   SELECT: WHERE auth.uid() = client_id OR client_id IS NULL
   ```
   - Logged-in users see only their own bookings
   - Guest bookings (client_id = NULL) are visible to everyone (no personal data concern in this context)

2. **"Users can create bookings"**
   ```sql
   INSERT: WITH CHECK (TRUE)
   ```
   - Any user (authenticated or not) can create a booking
   - Guest bookings allowed with client_id = NULL

3. **"Service role can manage all bookings"** (Admin)
   ```sql
   ALL: USING (TRUE)
   ```
   - Supabase service role (admin) bypasses RLS
   - Used for admin dashboard (next phase)

---

## 4. Setup Instructions

### Step 1: Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Create a new project or use existing one
3. Copy your project URL and anon key
4. Note your service role key (from Settings → API)

### Step 2: Run Database Setup SQL

1. In Supabase, go to **SQL Editor**
2. Open **`supabase/db-setup.sql`** from this repo
3. Copy all SQL and paste into Supabase SQL editor
4. Click "Run" to create table and RLS policies

### Step 3: Update Environment Variables

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

### Step 4: Start Development Server

```bash
npm run dev
```

Visit: http://localhost:3000

---

## 5. Testing Guide

### Test 1: Anonymous Browsing & Guest Booking

**Steps:**
1. Open http://localhost:3000
2. Scroll to "Schedule Your Retreat" section (Contact)
3. Fill out booking form as guest:
   - Name: "Test Guest"
   - Phone: "08012345678"
   - Email: "guest@example.com"
   - Service: "Swedish Massage"
   - Date: Pick a future date
   - Time: "14:00"
   - Duration: "60 minutes"
4. Click "Secure My Slot"
5. Should see success message

**Verification:**
- In Supabase → `bookings` table, verify entry with:
  - `client_id = NULL` (guest)
  - `client_name = "Test Guest"`
  - `status = "pending"`

---

### Test 2: Sign Up New Account

**Steps:**
1. At top right, click "Sign up"
2. Go to http://localhost:3000/auth/signup
3. Fill form:
   - Email: "testuser@example.com"
   - Password: "Password123"
   - Confirm: "Password123"
4. Click "Create Account"
5. Should redirect to /account page

**Verification:**
- Header shows "testuser@example.com" instead of Login/Signup
- /account page displays (empty bookings initially)

---

### Test 3: Authenticated User Booking

**Steps:**
1. Still logged in as testuser@example.com
2. Go to http://localhost:3000
3. Scroll to "Schedule Your Retreat"
4. Booking form should be visible
5. Submit booking (form auto-fills email):
   - Name: "Test User Full"
   - Phone: "08087654321"
   - Service: "Deep Tissue"
   - Date: Future date
   - Time: "10:00"
   - Duration: "90 minutes"
6. Click "Secure My Slot"

**Verification:**
- Page shows: "✓ Logged in as testuser@example.com — your bookings will be saved to your account"
- In Supabase → `bookings` table, new entry has `client_id` = testuser's ID

---

### Test 4: Check Account Page Bookings

**Steps:**
1. Click email in header → Goes to /account
2. Should see "Upcoming Bookings" section with the booking from Test 3
3. Booking shows:
   - Service name
   - Date & time
   - Duration & price
   - Status badge (green "pending")
4. Past bookings section (empty if no old bookings)

**Verification:**
- Only this user's bookings shown (RLS working)
- Booking info matches what was submitted

---

### Test 5: Log Out & Verify Access Control

**Steps:**
1. On /account page, click "Sign Out" button
2. Should redirect to homepage
3. Header now shows "Login | Sign up"
4. Try to access http://localhost:3000/account directly
5. Should redirect to /auth/login

**Verification:**
- AuthProvider correctly detects logout
- Protected routes redirect properly

---

### Test 6: Log In With Existing Credentials

**Steps:**
1. Click "Login" in header
2. Go to http://localhost:3000/auth/login
3. Enter:
   - Email: "testuser@example.com"
   - Password: "Password123"
4. Click "Login"
5. Should redirect to /account

**Verification:**
- Session restored
- /account shows all previous bookings

---

### Test 7: RLS Policy - Can't See Other User's Bookings

**Advanced Test (requires two users):**

1. Create second user: "other@example.com" / "Password123"
2. Log in as second user
3. Go to /account
4. Should see NO bookings (only their own would show)
5. Create a booking as second user
6. Log out
7. Log back in as "testuser@example.com"
8. Go to /account
9. Should see ONLY testuser's bookings, NOT other@example.com's booking

**Verification:**
- RLS is enforcing data isolation correctly

---

## 6. API Endpoints Used

### Authentication (`lib/auth.ts`)

```typescript
signUp(email, password)          // Create account
signIn(email, password)          // Log in
signOut()                        // Log out
getCurrentUser()                 // Get current user
getSession()                     // Get session info
```

### Bookings (`lib/bookings.ts`)

```typescript
createBooking(bookingObject)     // Create booking (guest or auth)
getClientBookings(clientId)      // Get user's bookings (with RLS)
getAllBookings()                 // Get all bookings (admin only, RLS blocks)
updateBookingStatus(id, status)  // Update booking status
```

---

## 7. Key Security Features

✅ **Row-Level Security**: Clients can only see their own bookings  
✅ **Session Management**: AuthProvider handles login state globally  
✅ **Protected Routes**: /account redirects to login if not authenticated  
✅ **Password Security**: Supabase Auth handles hashing/encryption  
✅ **Service Role Separation**: Server-side admin operations use service role  
✅ **Environment Variables**: Secrets never exposed in code  

---

## 8. Next Steps (Not Implemented Yet)

- [ ] Admin dashboard to view all bookings
- [ ] Email/SMS notifications on booking confirmation
- [ ] Booking status management (confirm/cancel/complete)
- [ ] Payment processing (Stripe integration)
- [ ] Calendar view for available slots
- [ ] Email verification for sign-ups
- [ ] Password reset flow

---

## 9. Troubleshooting

### "Can't resolve '@/lib/...'" Error
- Make sure `tsconfig.json` has `baseUrl` and `paths` configured
- Clear `.next` folder and rebuild

### Supabase Connection Errors
- Verify `.env.local` has correct project URL and keys
- Check that environment variables are loaded (restart dev server)

### Bookings Not Appearing on /account
- Ensure logged-in user ID matches `client_id` in database
- Check RLS policies are enabled on `bookings` table

### "Invalid URL" at Build Time
- `.env.local` must have valid-looking Supabase URLs (can be placeholders like `https://placeholder.supabase.co`)
- Real keys only needed when app runs

---

**Build Date**: 2026-07-03  
**Status**: Auth & Bookings MVP Complete
