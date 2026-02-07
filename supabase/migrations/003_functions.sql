-- Database functions and stored procedures

-- ============================================
-- FUNCTION: Calculate Mill Rate for a Cycle
-- ============================================
CREATE OR REPLACE FUNCTION calculate_mill_rate(p_cycle_id UUID)
RETURNS NUMERIC AS $$
DECLARE
  v_total_expense NUMERIC;
  v_stock_handover NUMERIC;
  v_total_mills NUMERIC;
  v_mill_rate NUMERIC;
BEGIN
  -- Get total expenses
  SELECT COALESCE(SUM(amount), 0)
  INTO v_total_expense
  FROM public.expenses
  WHERE cycle_id = p_cycle_id;

  -- Get stock handover value
  SELECT COALESCE(stock_handover_value, 0)
  INTO v_stock_handover
  FROM public.cycles
  WHERE id = p_cycle_id;

  -- Calculate total mills consumed
  SELECT COALESCE(SUM(
    CASE WHEN breakfast_status THEN 0.5 ELSE 0 END +
    CASE WHEN lunch_status THEN 1.0 ELSE 0 END +
    CASE WHEN dinner_status THEN 1.0 ELSE 0 END
  ), 1)  -- Default to 1 to avoid division by zero
  INTO v_total_mills
  FROM public.meals
  WHERE cycle_id = p_cycle_id;

  -- Calculate mill rate
  v_mill_rate := (v_total_expense + v_stock_handover) / v_total_mills;

  RETURN ROUND(v_mill_rate, 4);
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- FUNCTION: Calculate Member Cost for a Cycle
-- ============================================
CREATE OR REPLACE FUNCTION calculate_member_cost(p_user_id UUID, p_cycle_id UUID)
RETURNS NUMERIC AS $$
DECLARE
  v_member_mills NUMERIC;
  v_mill_rate NUMERIC;
  v_member_cost NUMERIC;
BEGIN
  -- Get member's total mills
  SELECT COALESCE(SUM(
    CASE WHEN breakfast_status THEN 0.5 ELSE 0 END +
    CASE WHEN lunch_status THEN 1.0 ELSE 0 END +
    CASE WHEN dinner_status THEN 1.0 ELSE 0 END
  ), 0)
  INTO v_member_mills
  FROM public.meals
  WHERE user_id = p_user_id AND cycle_id = p_cycle_id;

  -- Get mill rate
  v_mill_rate := calculate_mill_rate(p_cycle_id);

  -- Calculate cost
  v_member_cost := v_member_mills * v_mill_rate;

  RETURN ROUND(v_member_cost, 2);
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- FUNCTION: Calculate Member Balance
-- ============================================
CREATE OR REPLACE FUNCTION calculate_member_balance(p_user_id UUID, p_cycle_id UUID)
RETURNS NUMERIC AS $$
DECLARE
  v_total_deposits NUMERIC;
  v_member_cost NUMERIC;
  v_balance NUMERIC;
BEGIN
  -- Get total deposits
  SELECT COALESCE(SUM(amount), 0)
  INTO v_total_deposits
  FROM public.deposits
  WHERE user_id = p_user_id AND cycle_id = p_cycle_id;

  -- Get member cost
  v_member_cost := calculate_member_cost(p_user_id, p_cycle_id);

  -- Calculate balance
  v_balance := v_total_deposits - v_member_cost;

  RETURN ROUND(v_balance, 2);
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- FUNCTION: Initialize Daily Meals for All Users
-- ============================================
CREATE OR REPLACE FUNCTION initialize_daily_meals(p_date DATE DEFAULT CURRENT_DATE)
RETURNS INTEGER AS $$
DECLARE
  v_active_cycle_id UUID;
  v_rows_inserted INTEGER := 0;
BEGIN
  -- Get active cycle
  SELECT id INTO v_active_cycle_id
  FROM public.cycles
  WHERE is_active = true
  LIMIT 1;

  IF v_active_cycle_id IS NULL THEN
    RAISE EXCEPTION 'No active cycle found';
  END IF;

  -- Insert meal records for all users who don't have one for this date
  INSERT INTO public.meals (user_id, cycle_id, date, breakfast_status, lunch_status, dinner_status)
  SELECT 
    u.id,
    v_active_cycle_id,
    p_date,
    true,
    true,
    true
  FROM public.users u
  WHERE NOT EXISTS (
    SELECT 1 FROM public.meals m
    WHERE m.user_id = u.id AND m.date = p_date
  );

  GET DIAGNOSTICS v_rows_inserted = ROW_COUNT;

  RETURN v_rows_inserted;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- FUNCTION: Get Active Cycle
-- ============================================
CREATE OR REPLACE FUNCTION get_active_cycle()
RETURNS TABLE (
  id UUID,
  start_date DATE,
  end_date DATE,
  manager_id UUID,
  manager_name TEXT,
  stock_handover_value NUMERIC,
  days_elapsed INTEGER,
  mill_rate NUMERIC
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    c.id,
    c.start_date,
    c.end_date,
    c.manager_id,
    u.name as manager_name,
    c.stock_handover_value,
    (CURRENT_DATE - c.start_date) as days_elapsed,
    calculate_mill_rate(c.id) as mill_rate
  FROM public.cycles c
  LEFT JOIN public.users u ON c.manager_id = u.id
  WHERE c.is_active = true
  LIMIT 1;
END;
$$ LANGUAGE plpgsql;
