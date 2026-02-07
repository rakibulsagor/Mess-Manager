export * from './database.types';

// Application-level types
export type MealType = 'breakfast' | 'lunch' | 'dinner';

export interface MealStatus {
    breakfast: boolean;
    lunch: boolean;
    dinner: boolean;
}

export interface MealDeadlines {
    breakfast: Date;
    lunch: Date;
    dinner: Date;
}

export interface DailyMealCount {
    breakfast_on: number;
    breakfast_off: number;
    lunch_on: number;
    lunch_off: number;
    dinner_on: number;
    dinner_off: number;
    total_members: number;
}

export interface FinancialSummary {
    total_expenses: number;
    total_deposits: number;
    stock_handover: number;
    net_expense: number;
    total_mills: number;
    mill_rate: number;
}

export interface MemberBalance {
    user_id: string;
    name: string;
    room_no: string | null;
    total_deposits: number;
    total_mills: number;
    estimated_cost: number;
    current_balance: number;
}

export interface CycleStats {
    days_elapsed: number;
    days_remaining: number;
    total_members: number;
    total_expenses: number;
    current_mill_rate: number;
}
