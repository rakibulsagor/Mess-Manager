# MessMate - Smart Hostel Mess Management System

A comprehensive hostel mess management system implementing the "Mill System" with 15-day manager rotations, real-time meal tracking, and automated financial calculations.

## 🎯 Features

- **Mill System**: Fair cost distribution based on actual meal consumption (Breakfast = 0.5 mills, Lunch/Dinner = 1.0 mill)
- **Real-time Meal Tracking**: Members can toggle meals ON/OFF with deadline enforcement
- **15-Day Manager Rotation**: Automated cycle management with stock handover accounting
- **Financial Transparency**: Real-time mill rate calculations and balance tracking
- **Role-Based Access**: Separate dashboards for Members, Managers, and Admins
- **Secure**: Row-Level Security (RLS) policies in Supabase
- **Responsive**: Mobile-optimized interface

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js 18+ installed
- A Supabase account and project
- npm or yarn package manager

## 🚀 Setup Instructions

### 1. Clone and Install

```bash
cd Mess-Manager
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Project Settings → API to find your credentials
3. Run the SQL migrations in order:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_rls_policies.sql`
   - `supabase/migrations/003_functions.sql`

**To run migrations:**
- Go to Supabase Dashboard → SQL Editor
- Copy and paste each migration file
- Run them in order (001, 002, 003)

### 3. Configure Environment Variables

Copy the example file and fill in your Supabase credentials:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Optional: Customize meal deadlines (24-hour format HH:mm)
NEXT_PUBLIC_LUNCH_DEADLINE=10:00
NEXT_PUBLIC_DINNER_DEADLINE=16:00
NEXT_PUBLIC_BREAKFAST_DEADLINE=22:00
```

### 4. Create Initial Admin User

After running migrations, create your first admin user:

1. Sign up through the app at `/signup`
2. Go to Supabase Dashboard → Table Editor → `users` table
3. Find your user and change `role` from `member` to `admin`

### 5. Create First Cycle

As an admin:

1. Login and go to `/admin`
2. Create a new 15-day cycle
3. Assign a manager (optional)
4. The cycle will be set as active

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
src/
├── app/
│   ├── (auth)/          # Authentication pages
│   ├── (dashboard)/     # Protected dashboards
│   └── api/             # API routes (cron jobs)
├── features/
│   ├── meals/           # Meal toggle & tracking
│   ├── billing/         # Financial calculations
│   ├── cycles/          # Cycle management
│   └── users/           # User management
├── lib/
│   ├── supabase/        # Database clients
│   └── utils/           # Utility functions
├── components/ui/       # Reusable UI components
└── types/               # TypeScript definitions
```

## 🎨 User Roles

### Member
- Toggle meal status (ON/OFF)
- View 7-day meal schedule
- Track balance and deposits
- View mill rate and estimated cost

### Manager
- All member features
- View daily sheet for kitchen
- Add expenses (bazaar, utilities, salaries)
- Record member deposits
- Manage stock handover

### Admin
- All manager features
- Create/close cycles
- Assign managers
- Manage users and roles
- View system-wide analytics

## 🔐 Security

- Row Level Security (RLS) enabled on all tables
- Role-based access control
- Secure authentication via Supabase
- Protected API routes

## 📊 The Mill System Formula

```
Mill Rate = (Total Expenses + Stock Handover) / Total Mills Consumed
Member Cost = Member's Mills × Mill Rate
Balance = Total Deposits - Member Cost
```

## 🛣 Roadmap

Future enhancements planned:
- [ ] Manager dashboard (daily sheet, expense forms)
- [ ] Admin dashboard (user/cycle management)
- [ ] Real-time Supabase subscriptions
- [ ] Vercel Cron jobs for automation
- [ ] Email/push notifications
- [ ] Mobile app (React Native)
- [ ] Analytics and reporting
- [ ] Digital payment integration

## 📝 License

MIT

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Built with ❤️ for efficient hostel mess management**
