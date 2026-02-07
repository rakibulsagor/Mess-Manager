-- Row Level Security Policies

-- ============================================
-- USERS TABLE POLICIES
-- ============================================

-- Everyone can read all users (needed for manager/member lists)
CREATE POLICY "Users are viewable by everyone"
  ON public.users FOR SELECT
  TO authenticated
  USING (true);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON public.users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- Only admins can insert/delete users
CREATE POLICY "Admins can insert users"
  ON public.users FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can delete users"
  ON public.users FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ============================================
-- CYCLES TABLE POLICIES
-- ============================================

-- Everyone can view cycles
CREATE POLICY "Cycles are viewable by everyone"
  ON public.cycles FOR SELECT
  TO authenticated
  USING (true);

-- Only admins can manage cycles
CREATE POLICY "Admins can insert cycles"
  ON public.cycles FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can update cycles"
  ON public.cycles FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ============================================
-- MEALS TABLE POLICIES
-- ============================================

-- Users can view their own meals
CREATE POLICY "Users can view own meals"
  ON public.meals FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Managers and admins can view all meals
CREATE POLICY "Managers and admins can view all meals"
  ON public.meals FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );

-- System can insert meal records (for automated daily creation)
CREATE POLICY "Authenticated users can insert meals"
  ON public.meals FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Users can update only their own meals
CREATE POLICY "Users can update own meals"
  ON public.meals FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

-- ============================================
-- EXPENSES TABLE POLICIES
-- ============================================

-- Everyone can view expenses for transparency
CREATE POLICY "Expenses are viewable by everyone"
  ON public.expenses FOR SELECT
  TO authenticated
  USING (true);

-- Only managers can add expenses for their active cycle
CREATE POLICY "Managers can insert expenses for their cycle"
  ON public.expenses FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.cycles
      WHERE cycles.id = cycle_id
        AND cycles.manager_id = auth.uid()
        AND cycles.is_active = true
    )
  );

-- Admins can insert any expense
CREATE POLICY "Admins can insert any expense"
  ON public.expenses FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Managers can update/delete only their cycle's expenses
CREATE POLICY "Managers can update their cycle expenses"
  ON public.expenses FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.cycles
      WHERE cycles.id = cycle_id
        AND cycles.manager_id = auth.uid()
    )
  );

CREATE POLICY "Managers can delete their cycle expenses"
  ON public.expenses FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.cycles
      WHERE cycles.id = cycle_id
        AND cycles.manager_id = auth.uid()
    )
  );

-- Admins can update/delete any expense
CREATE POLICY "Admins can update any expense"
  ON public.expenses FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can delete any expense"
  ON public.expenses FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ============================================
-- DEPOSITS TABLE POLICIES
-- ============================================

-- Users can view their own deposits
CREATE POLICY "Users can view own deposits"
  ON public.deposits FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Managers and admins can view all deposits
CREATE POLICY "Managers and admins can view all deposits"
  ON public.deposits FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );

-- Managers can record deposits for their active cycle
CREATE POLICY "Managers can insert deposits for their cycle"
  ON public.deposits FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.cycles
      WHERE cycles.id = cycle_id
        AND cycles.manager_id = auth.uid()
        AND cycles.is_active = true
    )
  );

-- Admins can insert any deposit
CREATE POLICY "Admins can insert any deposit"
  ON public.deposits FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );
