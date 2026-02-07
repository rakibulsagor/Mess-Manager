import { Meal } from '@/types';

const BREAKFAST_MILLS = parseFloat(process.env.NEXT_PUBLIC_BREAKFAST_MILLS || '0.5');
const LUNCH_MILLS = parseFloat(process.env.NEXT_PUBLIC_LUNCH_MILLS || '1.0');
const DINNER_MILLS = parseFloat(process.env.NEXT_PUBLIC_DINNER_MILLS || '1.0');

/**
 * Calculate total mills consumed from meals data
 */
export function calculateTotalMills(meals: Meal[]): number {
    return meals.reduce((total, meal) => {
        let dayMills = 0;
        if (meal.breakfast_status) dayMills += BREAKFAST_MILLS;
        if (meal.lunch_status) dayMills += LUNCH_MILLS;
        if (meal.dinner_status) dayMills += DINNER_MILLS;
        return total + dayMills;
    }, 0);
}

/**
 * Calculate mills for a single user
 */
export function calculateUserMills(meals: Meal[]): number {
    return calculateTotalMills(meals);
}

/**
 * Calculate mill rate for a cycle
 * Formula: (Total Expenses + Stock Handover) / Total Mills
 */
export function calculateMillRate(
    totalExpenses: number,
    stockHandover: number,
    totalMills: number
): number {
    if (totalMills === 0) return 0;
    return (totalExpenses + stockHandover) / totalMills;
}

/**
 * Calculate member cost
 * Formula: User Mills × Mill Rate
 */
export function calculateMemberCost(userMills: number, millRate: number): number {
    return userMills * millRate;
}

/**
 * Calculate member balance
 * Formula: Total Deposits - Member Cost
 */
export function calculateMemberBalance(
    totalDeposits: number,
    memberCost: number
): number {
    return totalDeposits - memberCost;
}

/**
 * Format currency in local currency
 */
export function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'BDT',
        minimumFractionDigits: 2,
    }).format(amount);
}

/**
 * Format mill rate with precision
 */
export function formatMillRate(rate: number): string {
    return rate.toFixed(4);
}
