# Test Database CSV Files

This folder contains sample CSV data for testing the MessMate application in Supabase.

## 📁 Files Overview

### 1. **users.csv** (8 users)
- 1 Admin (Sagor Rahman - Room A-104)
- 1 Manager (Rahim Ahmed - Room B-205)
- 6 Members (various rooms)

### 2. **cycles.csv** (3 cycles)
- 2 past cycles (Jan 15-29, Jan 30-Feb 13)
- 1 active cycle (Feb 14-28) with stock handover value

### 3. **expenses.csv** (8 expenses)
- **Bazaar**: Rice, vegetables, chicken, fish, spices, meat, fruits (BDT 8,450)
- **Utility**: Gas refill, electricity (BDT 1,450)
- **Salary**: Cook payment (BDT 2,000)
- **Total**: BDT 11,900

### 4. **deposits.csv** (8 deposits)
- Member deposits ranging from BDT 500 to BDT 2,200
- **Total deposits**: BDT 13,300

### 5. **meals.csv** (16 meal records)
- 4 days of meal data (Feb 14-17)
- Mix of ON/OFF status for breakfast, lunch, dinner
- Shows realistic meal patterns

## 🚀 How to Import into Supabase

### ⚠️ IMPORTANT: Table Selection

There are **TWO** users tables in Supabase:
- **`auth.users`** - Supabase's auth table (email, password) ❌ DON'T USE THIS
- **`public.users`** - Your custom table (name, room_no, role) ✅ USE THIS

Always select **`public.users`** when importing user data!

### Method 1: Using SQL Script (Recommended - Easiest!) ⭐

1. **Open** `insert_test_data.sql` in this folder
2. **Copy all the SQL** (Ctrl+A, Ctrl+C)
3. **Go to Supabase** → SQL Editor → New Query
4. **Paste and Run** the entire script
5. **Done!** All test data inserted automatically

### Method 2: Using CSV Import (Manual)

1. **Go to Supabase Dashboard** → Your Project → Table Editor
2. **For each table**, select the correct table:
   - For users.csv → Select **`public.users`** (not auth.users!)
   - For cycles.csv → Select `cycles`
   - etc.
3. Click **"Insert"** → **"Insert row via CSV"**
4. Upload the CSV file
5. Click **"Import"**

### Method 3: Using Supabase SQL Editor (Advanced)

Run this SQL script to clear existing test data first (optional):

```sql
-- Clear existing data (be careful!)
DELETE FROM public.meals;
DELETE FROM public.deposits;
DELETE FROM public.expenses;
DELETE FROM public.cycles;
-- Don't delete users if you want to keep your current login
```

Then import using the CSV upload feature in Table Editor.

## ⚠️ Important Notes

1. **User IDs**: The first user (Sagor Rahman) uses the ID from your current signup. If you want to test with different users, create auth accounts first or update the IDs.

2. **Import Order**: Import in this order to avoid foreign key conflicts:
   - ✅ users.csv (first)
   - ✅ cycles.csv
   - ✅ expenses.csv
   - ✅ deposits.csv
   - ✅ meals.csv (last)

3. **Active Cycle**: The active cycle is set to Feb 14-28, 2026. Update dates if needed.

4. **Calculations**: With this test data:
   - Total Expenses: BDT 11,900
   - Stock Handover: BDT 1,350.75
   - Total Mills: ~50-60 mills (varies by meals)
   - **Mill Rate**: ~BDT 220-265/mill

## 🧪 Test Scenarios Covered

- ✅ Multiple user roles (admin, manager, members)
- ✅ Active and inactive billing cycles
- ✅ Various expense categories
- ✅ Member deposits with different amounts
- ✅ Realistic meal patterns (some skipped meals)
- ✅ Multi-day meal history

## 🔄 Quick Reset

To start fresh, delete all data from tables in reverse order:
```sql
DELETE FROM meals;
DELETE FROM deposits;
DELETE FROM expenses;
DELETE FROM cycles WHERE id != '770e8400-e29b-41d4-a716-446655440002';
```

Then re-import the CSVs!
