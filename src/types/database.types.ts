// Database types generated from Supabase schema
export type UserRole = 'admin' | 'manager' | 'member';
export type ExpenseCategory = 'bazaar' | 'utility' | 'salary';

export interface User {
    id: string;
    name: string;
    room_no: string | null;
    role: UserRole;
    avatar_url: string | null;
    created_at: string;
    updated_at: string;
}

export interface Cycle {
    id: string;
    start_date: string;
    end_date: string | null;
    manager_id: string | null;
    is_active: boolean;
    stock_handover_value: number;
    created_at: string;
}

export interface Meal {
    id: string;
    user_id: string;
    cycle_id: string;
    date: string;
    breakfast_status: boolean;
    lunch_status: boolean;
    dinner_status: boolean;
    created_at: string;
    updated_at: string;
}

export interface Expense {
    id: string;
    amount: number;
    description: string | null;
    category: ExpenseCategory;
    date: string;
    cycle_id: string;
    proof_image_url: string | null;
    created_by: string | null;
    created_at: string;
}

export interface Deposit {
    id: string;
    user_id: string;
    amount: number;
    date: string;
    cycle_id: string;
    recorded_by: string | null;
    created_at: string;
}

// Extended types with relations
export interface CycleWithManager extends Cycle {
    manager?: User;
}

export interface MealWithUser extends Meal {
    user?: User;
}

export interface ExpenseWithUser extends Expense {
    created_by_user?: User;
}

export interface DepositWithUser extends Deposit {
    user?: User;
    recorded_by_user?: User;
}
