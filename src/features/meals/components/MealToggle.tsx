'use client';

import { useOptimistic, useState, useTransition } from 'react';
import { Meal, MealType } from '@/types';
import { updateMealStatus } from '../actions';
import { isMealLocked, getMealStatusColor } from '@/lib/utils/deadlines';
import { formatDateForSQL, getDayName } from '@/lib/utils/dates';

interface MealToggleProps {
    meal: Meal;
    mealType: MealType;
    date: Date;
}

export function MealToggleButton({ meal, mealType, date }: MealToggleProps) {
    const [isPending, startTransition] = useTransition();
    const [error, setError] = useState<string | null>(null);

    // Get current status
    const currentStatus = meal[`${mealType}_status`];

    // Check if locked
    const isLocked = isMealLocked(mealType, date);

    // Get color based on status and lock state
    const color = getMealStatusColor(currentStatus, isLocked);

    const handleToggle = () => {
        if (isLocked) {
            setError('Deadline has passed for this meal');
            return;
        }

        setError(null);

        startTransition(async () => {
            const result = await updateMealStatus(
                meal.id,
                mealType,
                !currentStatus,
                formatDateForSQL(date)
            );

            if (result.error) {
                setError(result.error);
            }
        });
    };

    const colorClasses = {
        green: 'bg-green-500 hover:bg-green-600 text-white',
        red: 'bg-red-500 hover:bg-red-600 text-white',
        gray: 'bg-gray-300 text-gray-500 cursor-not-allowed',
    };

    const statusText = currentStatus ? 'ON' : 'OFF';

    return (
        <div className="flex flex-col items-center">
            <button
                onClick={handleToggle}
                disabled={isLocked || isPending}
                className={`
          px-4 py-2 rounded-lg font-semibold text-sm transition-colors
          ${colorClasses[color]}
          ${isLocked ? 'cursor-not-allowed' : ''}
          ${isPending ? 'opacity-50' : ''}
        `}
            >
                {isPending ? '...' : statusText}
            </button>
            {error && (
                <p className="text-xs text-red-500 mt-1">{error}</p>
            )}
            {isLocked && (
                <p className="text-xs text-gray-500 mt-1">Locked</p>
            )}
        </div>
    );
}

interface MealWeekViewProps {
    meals: Meal[];
    dates: Date[];
}

export function MealWeekView({ meals, dates }: MealWeekViewProps) {
    // Create a map for quick lookup
    const mealMap = new Map(meals.map((m) => [m.date, m]));

    return (
        <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Meal Schedule (7 Days)</h2>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b-2">
                            <th className="text-left py-3 px-2">Date</th>
                            <th className="text-center py-3 px-2">
                                <div className="flex flex-col items-center">
                                    <span className="font-semibold">Breakfast</span>
                                    <span className="text-xs text-gray-500">(0.5 mills)</span>
                                </div>
                            </th>
                            <th className="text-center py-3 px-2">
                                <div className="flex flex-col items-center">
                                    <span className="font-semibold">Lunch</span>
                                    <span className="text-xs text-gray-500">(1.0 mills)</span>
                                </div>
                            </th>
                            <th className="text-center py-3 px-2">
                                <div className="flex flex-col items-center">
                                    <span className="font-semibold">Dinner</span>
                                    <span className="text-xs text-gray-500">(1.0 mills)</span>
                                </div>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {dates.map((date) => {
                            const dateStr = formatDateForSQL(date);
                            const meal = mealMap.get(dateStr);

                            if (!meal) return null;

                            return (
                                <tr key={dateStr} className="border-b hover:bg-gray-50">
                                    <td className="py-3 px-2">
                                        <div>
                                            <div className="font-semibold">{getDayName(date)}</div>
                                            <div className="text-sm text-gray-600">{dateStr}</div>
                                        </div>
                                    </td>
                                    <td className="py-3 px-2 text-center">
                                        <MealToggleButton meal={meal} mealType="breakfast" date={date} />
                                    </td>
                                    <td className="py-3 px-2 text-center">
                                        <MealToggleButton meal={meal} mealType="lunch" date={date} />
                                    </td>
                                    <td className="py-3 px-2 text-center">
                                        <MealToggleButton meal={meal} mealType="dinner" date={date} />
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <div className="mt-6 flex gap-4 text-sm">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span>Meal ON</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-red-500 rounded"></div>
                    <span>Meal OFF</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-gray-300 rounded"></div>
                    <span>Locked (deadline passed)</span>
                </div>
            </div>
        </div>
    );
}
