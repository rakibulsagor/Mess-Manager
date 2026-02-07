-- =============================================
-- MESSMATE TEST DATA - DIRECT SQL INSERT
-- =============================================
-- Run this script in Supabase SQL Editor to populate test data
-- =============================================

-- 1. INSERT TEST USERS (public.users, not auth.users!)
-- Note: These use generated UUIDs, not real auth accounts
INSERT INTO public.users (id, name, room_no, role, created_at, updated_at) VALUES
('b2c3d4e5-f6a7-5b6c-9d0e-1f2a3b4c5d6e', 'Karim Hassan', 'C-301', 'member', NOW(), NOW()),
('c3d4e5f6-a7b8-6c7d-0e1f-2a3b4c5d6e7f', 'Shakib Khan', 'A-102', 'member', NOW(), NOW()),
('d4e5f6a7-b8c9-7d8e-1f2a-3b4c5d6e7f8a', 'Tamim Iqbal', 'B-203', 'member', NOW(), NOW()),
('e5f6a7b8-c9d0-8e9f-2a3b-4c5d6e7f8a9b', 'Mehedi Hasan', 'C-305', 'member', NOW(), NOW()),
('f6a7b8c9-d0e1-9f0a-3b4c-5d6e7f8a9b0c', 'Liton Das', 'A-108', 'member', NOW(), NOW()),
('a7b8c9d0-e1f2-0a1b-4c5d-6e7f8a9b0c1d', 'Mushfiqur Rahim', 'B-210', 'member', NOW(), NOW());

-- 2. INSERT TEST CYCLES
INSERT INTO public.cycles (id, start_date, end_date, manager_id, is_active, stock_handover_value, created_at) VALUES
('550e8400-e29b-41d4-a716-446655440000', '2026-01-15', '2026-01-29', 'e95e8cd8-7bd1-4918-8cee-bc6a7107a79b', false, 1500.00, '2026-01-15 09:00:00'),
('660e8400-e29b-41d4-a716-446655440001', '2026-01-30', '2026-02-13', 'e95e8cd8-7bd1-4918-8cee-bc6a7107a79b', false, 1200.50, '2026-01-30 09:00:00');

-- Note: Delete the existing active cycle first if needed
-- DELETE FROM public.cycles WHERE is_active = true;

-- 3. INSERT TEST EXPENSES (for the most recent cycle)
INSERT INTO public.expenses (id, amount, description, category, date, cycle_id, created_by, created_at) VALUES
('111e8400-e29b-41d4-a716-446655440000', 3500.00, 'Rice and vegetables from local market', 'bazaar', '2026-02-15', '660e8400-e29b-41d4-a716-446655440001', 'e95e8cd8-7bd1-4918-8cee-bc6a7107a79b', NOW()),
('222e8400-e29b-41d4-a716-446655440001', 1200.00, 'Chicken and fish', 'bazaar', '2026-02-16', '660e8400-e29b-41d4-a716-446655440001', 'e95e8cd8-7bd1-4918-8cee-bc6a7107a79b', NOW()),
('333e8400-e29b-41d4-a716-446655440002', 850.00, 'Cooking gas refill', 'utility', '2026-02-17', '660e8400-e29b-41d4-a716-446655440001', 'e95e8cd8-7bd1-4918-8cee-bc6a7107a79b', NOW()),
('444e8400-e29b-41d4-a716-446655440003', 2000.00, 'Cook salary payment', 'salary', '2026-02-18', '660e8400-e29b-41d4-a716-446655440001', 'e95e8cd8-7bd1-4918-8cee-bc6a7107a79b', NOW()),
('555e8400-e29b-41d4-a716-446655440004', 450.00, 'Spices and condiments', 'bazaar', '2026-02-19', '660e8400-e29b-41d4-a716-446655440001', 'e95e8cd8-7bd1-4918-8cee-bc6a7107a79b', NOW()),
('666e8400-e29b-41d4-a716-446655440005', 600.00, 'Electricity bill', 'utility', '2026-02-20', '660e8400-e29b-41d4-a716-446655440001', 'e95e8cd8-7bd1-4918-8cee-bc6a7107a79b', NOW()),
('777e8400-e29b-41d4-a716-446655440006', 1800.00, 'Meat and vegetables', 'bazaar', '2026-02-21', '660e8400-e29b-41d4-a716-446655440001', 'e95e8cd8-7bd1-4918-8cee-bc6a7107a79b', NOW()),
('888e8400-e29b-41d4-a716-446655440007', 750.00, 'Fruits and dairy', 'bazaar', '2026-02-22', '660e8400-e29b-41d4-a716-446655440001', 'e95e8cd8-7bd1-4918-8cee-bc6a7107a79b', NOW());

-- 4. INSERT TEST DEPOSITS
INSERT INTO public.deposits (id, user_id, amount, date, cycle_id, recorded_by, created_at) VALUES
('d1111111-e29b-41d4-a716-446655440000', 'b2c3d4e5-f6a7-5b6c-9d0e-1f2a3b4c5d6e', 2000.00, '2026-02-14', '660e8400-e29b-41d4-a716-446655440001', 'e95e8cd8-7bd1-4918-8cee-bc6a7107a79b', NOW()),
('d2222222-e29b-41d4-a716-446655440001', 'c3d4e5f6-a7b8-6c7d-0e1f-2a3b4c5d6e7f', 1800.00, '2026-02-14', '660e8400-e29b-41d4-a716-446655440001', 'e95e8cd8-7bd1-4918-8cee-bc6a7107a79b', NOW()),
('d3333333-e29b-41d4-a716-446655440002', 'd4e5f6a7-b8c9-7d8e-1f2a-3b4c5d6e7f8a', 2200.00, '2026-02-15', '660e8400-e29b-41d4-a716-446655440001', 'e95e8cd8-7bd1-4918-8cee-bc6a7107a79b', NOW()),
('d4444444-e29b-41d4-a716-446655440003', 'e5f6a7b8-c9d0-8e9f-2a3b-4c5d6e7f8a9b', 1900.00, '2026-02-15', '660e8400-e29b-41d4-a716-446655440001', 'e95e8cd8-7bd1-4918-8cee-bc6a7107a79b', NOW()),
('d5555555-e29b-41d4-a716-446655440004', 'f6a7b8c9-d0e1-9f0a-3b4c-5d6e7f8a9b0c', 2100.00, '2026-02-16', '660e8400-e29b-41d4-a716-446655440001', 'e95e8cd8-7bd1-4918-8cee-bc6a7107a79b', NOW()),
('d6666666-e29b-41d4-a716-446655440005', 'a7b8c9d0-e1f2-0a1b-4c5d-6e7f8a9b0c1d', 2000.00, '2026-02-16', '660e8400-e29b-41d4-a716-446655440001', 'e95e8cd8-7bd1-4918-8cee-bc6a7107a79b', NOW());

-- 5. INSERT TEST MEALS (4 days of data)
INSERT INTO public.meals (id, user_id, cycle_id, date, breakfast_status, lunch_status, dinner_status, created_at, updated_at) VALUES
-- Feb 14
('m1111111-e29b-41d4-a716-446655440000', 'b2c3d4e5-f6a7-5b6c-9d0e-1f2a3b4c5d6e', '660e8400-e29b-41d4-a716-446655440001', '2026-02-14', true, true, true, NOW(), NOW()),
('m1111112-e29b-41d4-a716-446655440001', 'c3d4e5f6-a7b8-6c7d-0e1f-2a3b4c5d6e7f', '660e8400-e29b-41d4-a716-446655440001', '2026-02-14', true, true, true, NOW(), NOW()),
('m1111113-e29b-41d4-a716-446655440002', 'd4e5f6a7-b8c9-7d8e-1f2a-3b4c5d6e7f8a', '660e8400-e29b-41d4-a716-446655440001', '2026-02-14', false, true, true, NOW(), NOW()),
('m1111114-e29b-41d4-a716-446655440003', 'e5f6a7b8-c9d0-8e9f-2a3b-4c5d6e7f8a9b', '660e8400-e29b-41d4-a716-446655440001', '2026-02-14', true, false, true, NOW(), NOW()),
-- Feb 15
('m2222221-e29b-41d4-a716-446655440010', 'b2c3d4e5-f6a7-5b6c-9d0e-1f2a3b4c5d6e', '660e8400-e29b-41d4-a716-446655440001', '2026-02-15', true, true, false, NOW(), NOW()),
('m2222222-e29b-41d4-a716-446655440011', 'c3d4e5f6-a7b8-6c7d-0e1f-2a3b4c5d6e7f', '660e8400-e29b-41d4-a716-446655440001', '2026-02-15', true, true, true, NOW(), NOW()),
('m2222223-e29b-41d4-a716-446655440012', 'd4e5f6a7-b8c9-7d8e-1f2a-3b4c5d6e7f8a', '660e8400-e29b-41d4-a716-446655440001', '2026-02-15', true, true, true, NOW(), NOW()),
('m2222224-e29b-41d4-a716-446655440013', 'e5f6a7b8-c9d0-8e9f-2a3b-4c5d6e7f8a9b', '660e8400-e29b-41d4-a716-446655440001', '2026-02-15', false, true, true, NOW(), NOW()),
-- Feb 16
('m3333331-e29b-41d4-a716-446655440020', 'b2c3d4e5-f6a7-5b6c-9d0e-1f2a3b4c5d6e', '660e8400-e29b-41d4-a716-446655440001', '2026-02-16', true, true, true, NOW(), NOW()),
('m3333332-e29b-41d4-a716-446655440021', 'c3d4e5f6-a7b8-6c7d-0e1f-2a3b4c5d6e7f', '660e8400-e29b-41d4-a716-446655440001', '2026-02-16', true, false, true, NOW(), NOW()),
('m3333333-e29b-41d4-a716-446655440022', 'd4e5f6a7-b8c9-7d8e-1f2a-3b4c5d6e7f8a', '660e8400-e29b-41d4-a716-446655440001', '2026-02-16', true, true, false, NOW(), NOW()),
('m3333334-e29b-41d4-a716-446655440023', 'e5f6a7b8-c9d0-8e9f-2a3b-4c5d6e7f8a9b', '660e8400-e29b-41d4-a716-446655440001', '2026-02-16', true, true, true, NOW(), NOW()),
-- Feb 17
('m4444441-e29b-41d4-a716-446655440030', 'f6a7b8c9-d0e1-9f0a-3b4c-5d6e7f8a9b0c', '660e8400-e29b-41d4-a716-446655440001', '2026-02-17', true, true, true, NOW(), NOW()),
('m4444442-e29b-41d4-a716-446655440031', 'a7b8c9d0-e1f2-0a1b-4c5d-6e7f8a9b0c1d', '660e8400-e29b-41d4-a716-446655440001', '2026-02-17', false, false, true, NOW(), NOW()),
('m4444443-e29b-41d4-a716-446655440032', 'b2c3d4e5-f6a7-5b6c-9d0e-1f2a3b4c5d6e', '660e8400-e29b-41d4-a716-446655440001', '2026-02-17', true, true, true, NOW(), NOW()),
('m4444444-e29b-41d4-a716-446655440033', 'c3d4e5f6-a7b8-6c7d-0e1f-2a3b4c5d6e7f', '660e8400-e29b-41d4-a716-446655440001', '2026-02-17', true, true, false, NOW(), NOW());

-- =============================================
-- VERIFY DATA
-- =============================================
SELECT 'Users inserted:' as info, COUNT(*) as count FROM public.users WHERE id != 'e95e8cd8-7bd1-4918-8cee-bc6a7107a79b';
SELECT 'Cycles inserted:' as info, COUNT(*) as count FROM public.cycles WHERE id IN ('550e8400-e29b-41d4-a716-446655440000', '660e8400-e29b-41d4-a716-446655440001');
SELECT 'Expenses inserted:' as info, COUNT(*) as count FROM public.expenses;
SELECT 'Deposits inserted:' as info, COUNT(*) as count FROM public.deposits;
SELECT 'Meals inserted:' as info, COUNT(*) as count FROM public.meals;
