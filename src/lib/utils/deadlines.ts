import { MealType, MealDeadlines } from '@/types';
import { parse, isBefore, isAfter, set } from 'date-fns';

// Get deadline times from environment or use defaults
const LUNCH_DEADLINE = process.env.NEXT_PUBLIC_LUNCH_DEADLINE || '10:00';
const DINNER_DEADLINE = process.env.NEXT_PUBLIC_DINNER_DEADLINE || '16:00';
const BREAKFAST_DEADLINE = process.env.NEXT_PUBLIC_BREAKFAST_DEADLINE || '22:00';

/**
 * Get deadlines for a specific date
 * Breakfast deadline is actually for the NEXT day
 */
export function getDeadlines(date: Date = new Date()): MealDeadlines {
    const [lunchHour, lunchMinute] = LUNCH_DEADLINE.split(':').map(Number);
    const [dinnerHour, dinnerMinute] = DINNER_DEADLINE.split(':').map(Number);
    const [breakfastHour, breakfastMinute] = BREAKFAST_DEADLINE.split(':').map(Number);

    return {
        // Today's lunch deadline (e.g., 10:00 AM today)
        lunch: set(date, { hours: lunchHour, minutes: lunchMinute, seconds: 0 }),

        // Today's dinner deadline (e.g., 4:00 PM today)
        dinner: set(date, { hours: dinnerHour, minutes: dinnerMinute, seconds: 0 }),

        // Tomorrow's breakfast deadline is tonight (e.g., 10:00 PM today)
        breakfast: set(date, { hours: breakfastHour, minutes: breakfastMinute, seconds: 0 }),
    };
}

/**
 * Check if a meal is locked (deadline has passed)
 */
export function isMealLocked(
    mealType: MealType,
    mealDate: Date,
    currentTime: Date = new Date()
): boolean {
    const deadlines = getDeadlines(mealDate);

    switch (mealType) {
        case 'lunch':
            return isAfter(currentTime, deadlines.lunch);
        case 'dinner':
            return isAfter(currentTime, deadlines.dinner);
        case 'breakfast':
            // Breakfast for tomorrow is locked if we're past tonight's deadline
            const yesterdayDeadline = getDeadlines(
                new Date(mealDate.getTime() - 24 * 60 * 60 * 1000)
            );
            return isAfter(currentTime, yesterdayDeadline.breakfast);
        default:
            return false;
    }
}

/**
 * Get the next upcoming deadline
 */
export function getNextDeadline(currentTime: Date = new Date()): {
    type: MealType;
    deadline: Date;
    timeRemaining: number;
} | null {
    const deadlines = getDeadlines(currentTime);
    const upcomingDeadlines: Array<{ type: MealType; deadline: Date }> = [];

    // Check today's deadlines
    if (isBefore(currentTime, deadlines.lunch)) {
        upcomingDeadlines.push({ type: 'lunch', deadline: deadlines.lunch });
    }
    if (isBefore(currentTime, deadlines.dinner)) {
        upcomingDeadlines.push({ type: 'dinner', deadline: deadlines.dinner });
    }
    if (isBefore(currentTime, deadlines.breakfast)) {
        upcomingDeadlines.push({ type: 'breakfast', deadline: deadlines.breakfast });
    }

    if (upcomingDeadlines.length === 0) {
        // All deadlines passed for today, next is tomorrow's lunch
        const tomorrow = new Date(currentTime.getTime() + 24 * 60 * 60 * 1000);
        const tomorrowDeadlines = getDeadlines(tomorrow);
        return {
            type: 'lunch',
            deadline: tomorrowDeadlines.lunch,
            timeRemaining: tomorrowDeadlines.lunch.getTime() - currentTime.getTime(),
        };
    }

    // Sort by time and return the soonest
    upcomingDeadlines.sort((a, b) => a.deadline.getTime() - b.deadline.getTime());
    const next = upcomingDeadlines[0];

    return {
        type: next.type,
        deadline: next.deadline,
        timeRemaining: next.deadline.getTime() - currentTime.getTime(),
    };
}

/**
 * Format time remaining in a human-readable format
 */
export function formatTimeRemaining(milliseconds: number): string {
    const hours = Math.floor(milliseconds / (1000 * 60 * 60));
    const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));

    if (hours > 0) {
        return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
}

/**
 * Get color status for a meal based on lock state
 */
export function getMealStatusColor(
    isOn: boolean,
    isLocked: boolean
): 'green' | 'red' | 'gray' {
    if (isLocked) return 'gray';
    return isOn ? 'green' : 'red';
}
