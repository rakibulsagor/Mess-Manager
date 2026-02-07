# 🚀 Complete Setup Guide - MessMate

Follow these steps **in order** to get your MessMate system running.

---

## Step 1: Create Supabase Account & Project

### 1.1 Sign Up / Log In
1. Go to **https://supabase.com**
2. Click **"Start your project"** or **"Sign in"** (top right)
3. Sign up with GitHub, Google, or email

### 1.2 Create New Project
1. Once logged in, click **"New Project"**
2. Fill in:
   - **Name**: `messmate` (or any name you prefer)
   - **Database Password**: Choose a strong password (save it!)
   - **Region**: Select closest to you
   - **Pricing Plan**: Free tier is fine for development
3. Click **"Create new project"**
4. ⏳ Wait 1-2 minutes for project to initialize

---

## Step 2: Get Your API Keys

### 2.1 Navigate to API Settings
1. In your Supabase project dashboard, look at the **left sidebar**
2. Click **⚙️ Project Settings** (gear icon at bottom)
3. Click **API** in the settings menu

### 2.2 Copy Your Credentials
You'll see a page with your API keys. You need **3 things**:

#### A. Project URL
- Located at the top under "Project URL"
- Looks like: `https://abcdefghijk.supabase.co`
- **Copy this entire URL**

#### B. Anon (public) Key
- Under "Project API keys"
- Find the key labeled **"anon" "public"**
- Click the **copy icon** 📋 next to it
- **Save this key** (it's long!)

#### C. Service Role Key
- Same section, find **"service_role" "secret"**
- ⚠️ Click **"Reveal"** first (it's hidden by default)
- Click the **copy icon** 📋
- **Save this key** (keep it secret!)

---

## Step 3: Configure Your `.env.local` File

I've already created a `.env.local` file in your project. Now you'll fill it in:

### 3.1 Open the File
```bash
# Open in your editor:
code /home/darkman/projects/Mess-Manager/.env.local
```

### 3.2 Replace Placeholders
Replace these three lines with your actual values:

```env
NEXT_PUBLIC_SUPABASE_URL=YOUR_PROJECT_URL_HERE        ← Paste your Project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY_HERE      ← Paste your Anon Key  
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY_HERE  ← Paste your Service Role Key
```

**Example (with fake keys):**
```env
NEXT_PUBLIC_SUPABASE_URL=https://xyzproject.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZha2VrZXkxMjM0NTYiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTcwMDAwMDAwMCwiZXhwIjoyMDE1NTc2MDAwfQ.fake_signature_here
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZha2VrZXkxMjM0NTYiLCJyb2xlIjoic2VydmljZV9yb2xlIiwiaWF0IjoxNzAwMDAwMDAwLCJleHAiOjIwMTU1NzYwMDB9.fake_signature_here
```

### 3.3 Save the File
- Press `Ctrl+S` to save
- ⚠️ **Never commit this file to Git** (it's already in `.gitignore`)

---

## Step 4: Run Database Migrations

Now we need to create the database tables.

### 4.1 Open Supabase SQL Editor
1. Go back to your Supabase project dashboard
2. In the left sidebar, find **📊 SQL Editor**
3. Click **"New query"**

### 4.2 Run Migration 001 (Schema)
1. Open: `/home/darkman/projects/Mess-Manager/supabase/migrations/001_initial_schema.sql`
2. **Copy the entire file contents**
3. Paste into the Supabase SQL Editor
4. Click **"Run"** (or press `Ctrl+Enter`)
5. ✅ You should see "Success. No rows returned"

### 4.3 Run Migration 002 (Security)
1. Open: `/home/darkman/projects/Mess-Manager/supabase/migrations/002_rls_policies.sql`
2. **Copy the entire file contents**
3. Paste into the Supabase SQL Editor (clear the previous query first)
4. Click **"Run"**
5. ✅ Success!

### 4.4 Run Migration 003 (Functions)
1. Open: `/home/darkman/projects/Mess-Manager/supabase/migrations/003_functions.sql`
2. **Copy the entire file contents**
3. Paste into the Supabase SQL Editor
4. Click **"Run"**
5. ✅ Success!

### 4.5 Verify Tables Created
1. In Supabase left sidebar, click **🗂️ Table Editor**
2. You should see 5 tables:
   - `users`
   - `cycles`
   - `meals`
   - `expenses`
   - `deposits`

If you see all 5 tables, **you're done!** ✅

---

## Step 5: Start the Development Server

### 5.1 Open Terminal
```bash
cd /home/darkman/projects/Mess-Manager
```

### 5.2 Start Next.js
```bash
npm run dev
```

You should see:
```
▲ Next.js 14.2.35
- Local:        http://localhost:3000
- Network:      http://192.168.x.x:3000

✓ Ready in 2.5s
```

### 5.3 Open Your Browser
1. Go to: **http://localhost:3000**
2. You should see the **MessMate landing page** 🎉

---

## Step 6: Create Your First User

### 6.1 Sign Up
1. Click **"Sign Up"** on the landing page
2. Fill in:
   - Full Name: Your name
   - Room Number: e.g., "A-101"
   - Email: Your email
   - Password: At least 6 characters
3. Click **"Create Account"**
4. ⏳ Wait for account creation
5. You'll be redirected to `/member` dashboard

### 6.2 Upgrade to Admin (Optional)
To access admin features later:

1. Go to Supabase → **Table Editor** → **users** table
2. Find your user row
3. Click on the **role** field
4. Change from `member` to `admin`
5. Click **Save**
6. Log out and log back in
7. You'll now be redirected to `/admin` (when built)

---

## Step 7: Create Your First Cycle

For the system to work, you need at least one active cycle.

### Option A: Via Supabase SQL Editor (Quick Start)
```sql
INSERT INTO cycles (start_date, is_active)
VALUES (CURRENT_DATE, true);
```

### Option B: Via Admin Dashboard (Coming Soon)
The admin dashboard will have a UI for this.

---

## 🎉 You're All Set!

### What You Can Do Now:
- ✅ Sign up / Log in
- ✅ Toggle meals for the next 7 days
- ✅ View your balance and mill rate
- ✅ See deposit history

### What's Next (Not Built Yet):
- Manager dashboard (daily sheet, expenses, deposits)
- Admin dashboard (user management, cycle management)
- Real-time updates
- Notifications

---

## 🐛 Troubleshooting

### "Cannot find module 'next'"
```bash
npm install
```

### "Supabase client error"
- Check your `.env.local` has correct keys
- Make sure you didn't include extra spaces
- Restart the dev server: `Ctrl+C` then `npm run dev`

### "No active cycle" error
- Run the SQL to create a cycle (Step 7)

### Tables not showing in Supabase
- Re-run the migrations
- Check for SQL errors in the SQL Editor

---

## 📞 Need Help?

Check the documentation:
- `README.md` - Project overview
- `walkthrough.md` - Technical implementation details
- Database schema: `supabase/migrations/`

---

**Happy coding! 🚀**
