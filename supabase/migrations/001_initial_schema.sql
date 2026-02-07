-- Custom ENUMs for type safety
CREATE TYPE user_role AS ENUM ('admin', 'manager', 'member');
CREATE TYPE expense_category AS ENUM ('bazaar', 'utility', 'salary');

-- Users Table (extends Supabase auth.users)
CREATE TABLE public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL PRIMARY KEY,
  name TEXT NOT NULL,
  room_no TEXT,
  role user_role DEFAULT 'member' NOT NULL,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Cycles Table (15-day rotational periods)
CREATE TABLE public.cycles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  start_date DATE DEFAULT CURRENT_DATE NOT NULL,
  end_date DATE,
  manager_id UUID REFERENCES public.users(id),
  is_active BOOLEAN DEFAULT true NOT NULL,
  stock_handover_value NUMERIC(12, 2) DEFAULT 0.00,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(is_active) WHERE is_active = true  -- Only one active cycle at a time
);

-- Meals Table (Daily consumption status)
CREATE TABLE public.meals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  cycle_id UUID REFERENCES public.cycles(id) ON DELETE CASCADE NOT NULL,
  date DATE DEFAULT CURRENT_DATE NOT NULL,
  breakfast_status BOOLEAN DEFAULT true NOT NULL,
  lunch_status BOOLEAN DEFAULT true NOT NULL,
  dinner_status BOOLEAN DEFAULT true NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id, date)  -- One record per user per day
);

-- Expenses Table (Bazaar, utilities, salaries)
CREATE TABLE public.expenses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
  description TEXT,
  category expense_category NOT NULL,
  date DATE DEFAULT CURRENT_DATE NOT NULL,
  cycle_id UUID REFERENCES public.cycles(id) ON DELETE CASCADE NOT NULL,
  proof_image_url TEXT,
  created_by UUID REFERENCES public.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Deposits Table (Member payments)
CREATE TABLE public.deposits (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
  date DATE DEFAULT CURRENT_DATE NOT NULL,
  cycle_id UUID REFERENCES public.cycles(id) ON DELETE CASCADE NOT NULL,
  recorded_by UUID REFERENCES public.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Indexes for performance
CREATE INDEX idx_meals_user_date ON public.meals(user_id, date);
CREATE INDEX idx_meals_cycle ON public.meals(cycle_id);
CREATE INDEX idx_expenses_cycle ON public.expenses(cycle_id);
CREATE INDEX idx_deposits_user ON public.deposits(user_id);
CREATE INDEX idx_deposits_cycle ON public.deposits(cycle_id);
CREATE INDEX idx_cycles_active ON public.cycles(is_active) WHERE is_active = true;

-- Enable Row Level Security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cycles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deposits ENABLE ROW LEVEL SECURITY;

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_meals_updated_at BEFORE UPDATE ON public.meals
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
