'use server';

import { createClient } from '@/lib/supabase/server';

/**
 * Get financial summary for current cycle
 */
export async function getFinancialSummary() {
    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
        return { error: 'Unauthorized', data: null };
    }

    // Get active cycle
    const { data: cycle } = await supabase
        .from('cycles')
        .select('*')
        .eq('is_active', true)
        .single();

    if (!cycle) {
        return { error: 'No active cycle', data: null };
    }

    // Get total expenses
    const { data: expenses } = await supabase
        .from('expenses')
        .select('amount')
        .eq('cycle_id', cycle.id);

    const totalExpenses = expenses?.reduce((sum, exp) => sum + Number(exp.amount), 0) || 0;

    // Get user's meals
    const { data: userMeals } = await supabase
        .from('meals')
        .select('*')
        .eq('user_id', user.id)
        .eq('cycle_id', cycle.id);

    // Calculate user's mills
    const userMills = userMeals?.reduce((sum, meal) => {
        let mills = 0;
        if (meal.breakfast_status) mills += 0.5;
        if (meal.lunch_status) mills += 1.0;
        if (meal.dinner_status) mills += 1.0;
        return sum + mills;
    }, 0) || 0;

    // Get all meals for cycle to calculate total mills
    const { data: allMeals } = await supabase
        .from('meals')
        .select('*')
        .eq('cycle_id', cycle.id);

    const totalMills = allMeals?.reduce((sum, meal) => {
        let mills = 0;
        if (meal.breakfast_status) mills += 0.5;
        if (meal.lunch_status) mills += 1.0;
        if (meal.dinner_status) mills += 1.0;
        return sum + mills;
    }, 0) || 1; // Prevent division by zero

    // Calculate mill rate
    const netExpense = totalExpenses + Number(cycle.stock_handover_value);
    const millRate = netExpense / totalMills;

    // Calculate user's cost
    const userCost = userMills * millRate;

    // Get user's deposits
    const { data: deposits } = await supabase
        .from('deposits')
        .select('amount')
        .eq('user_id', user.id)
        .eq('cycle_id', cycle.id);

    const totalDeposits = deposits?.reduce((sum, dep) => sum + Number(dep.amount), 0) || 0;

    // Calculate balance
    const balance = totalDeposits - userCost;

    return {
        data: {
            totalExpenses,
            stockHandover: Number(cycle.stock_handover_value),
            netExpense,
            totalMills,
            userMills,
            millRate,
            userCost,
            totalDeposits,
            balance,
        },
        error: null,
    };
}

/**
 * Get deposit history for current user
 */
export async function getDepositHistory() {
    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
        return { error: 'Unauthorized', data: [] };
    }

    const { data, error } = await supabase
        .from('deposits')
        .select('*, recorded_by_user:recorded_by(name)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

    if (error) {
        return { error: error.message, data: [] };
    }

    return { data: data || [], error: null };
}
