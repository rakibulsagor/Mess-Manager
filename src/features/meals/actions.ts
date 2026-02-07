'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { MealType } from '@/types';
import { isMealLocked } from '@/lib/utils/deadlines';
import { formatDateForSQL } from '@/lib/utils/dates';

/**
 * Update meal status for a user
 */
export async function updateMealStatus(
    mealId: string,
    mealType: MealType,
    newStatus: boolean,
    mealDate: string
) {
    const supabase = await createClient();

    // Get current user
    const {
        data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
        return { error: 'Unauthorized' };
    }

    // Check if deadline has passed
    const dateObj = new Date(mealDate);
    if (isMealLocked(mealType, dateObj)) {
        return { error: 'Deadline has passed for this meal' };
    }

    // Update the meal status
    const columnName = `${mealType}_status`;
    const { error } = await supabase
        .from('meals')
        .update({ [columnName]: newStatus })
        .eq('id', mealId)
        .eq('user_id', user.id); // Ensure user can only update their own meals

    if (error) {
        return { error: error.message };
    }

    revalidatePath('/member');
    return { success: true };
}

/**
 * Get meal status for a user for a date range
 */
export async function getMealStatusForWeek(startDate: Date, endDate: Date) {
    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
        return { error: 'Unauthorized', data: [] };
    }

    // Get active cycle
    const { data: cycle } = await supabase
        .from('cycles')
        .select('id')
        .eq('is_active', true)
        .single();

    if (!cycle) {
        return { error: 'No active cycle', data: [] };
    }

    const { data, error } = await supabase
        .from('meals')
        .select('*')
        .eq('user_id', user.id)
        .eq('cycle_id', cycle.id)
        .gte('date', formatDateForSQL(startDate))
        .lte('date', formatDateForSQL(endDate))
        .order('date', { ascending: true });

    if (error) {
        return { error: error.message, data: [] };
    }

    return { data: data || [], error: null };
}

/**
 * Initialize meal records for a user for missing dates
 */
export async function initializeMealRecords(dates: Date[]) {
    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
        return { error: 'Unauthorized' };
    }

    // Get active cycle
    const { data: cycle } = await supabase
        .from('cycles')
        .select('id')
        .eq('is_active', true)
        .single();

    if (!cycle) {
        return { error: 'No active cycle' };
    }

    // Check which dates already have records
    const { data: existingMeals } = await supabase
        .from('meals')
        .select('date')
        .eq('user_id', user.id)
        .eq('cycle_id', cycle.id)
        .in(
            'date',
            dates.map((d) => formatDateForSQL(d))
        );

    const existingDates = new Set(existingMeals?.map((m) => m.date) || []);

    // Insert missing records
    const missingDates = dates
        .filter((d) => !existingDates.has(formatDateForSQL(d)))
        .map((d) => ({
            user_id: user.id,
            cycle_id: cycle.id,
            date: formatDateForSQL(d),
            breakfast_status: true,
            lunch_status: true,
            dinner_status: true,
        }));

    if (missingDates.length > 0) {
        const { error } = await supabase.from('meals').insert(missingDates);

        if (error) {
            return { error: error.message };
        }
    }

    revalidatePath('/member');
    return { success: true };
}
