import {
    format,
    parseISO,
    addDays,
    subDays,
    startOfDay,
    endOfDay,
    differenceInDays,
} from 'date-fns';

export { format, parseISO, addDays, subDays, startOfDay, endOfDay, differenceInDays };

/**
 * Format date for display
 */
export function formatDate(date: string | Date): string {
    const d = typeof date === 'string' ? parseISO(date) : date;
    return format(d, 'MMM dd, yyyy');
}

/**
 * Format date for SQL (YYYY-MM-DD)
 */
export function formatDateForSQL(date: Date): string {
    return format(date, 'yyyy-MM-dd');
}

/**
 * Get array of dates for a week starting from a given date
 */
export function getWeekDates(startDate: Date = new Date()): Date[] {
    return Array.from({ length: 7 }, (_, i) => addDays(startDate, i));
}

/**
 * Get day name from date
 */
export function getDayName(date: Date): string {
    return format(date, 'EEE');
}

/**
 * Check if a date is today
 */
export function isToday(date: Date): boolean {
    const today = new Date();
    return formatDateForSQL(date) === formatDateForSQL(today);
}

/**
 * Check if a date is in the past
 */
export function isPast(date: Date): boolean {
    const today = startOfDay(new Date());
    return date < today;
}

/**
 * Check if a date is in the future
 */
export function isFuture(date: Date): boolean {
    const today = endOfDay(new Date());
    return date > today;
}
