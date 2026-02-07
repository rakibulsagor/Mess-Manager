import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { getMealStatusForWeek, initializeMealRecords } from '@/features/meals/actions';
import { getFinancialSummary, getDepositHistory } from '@/features/billing/actions';
import { MealWeekView } from '@/features/meals/components/MealToggle';
import { BalanceCard } from '@/features/billing/components/BalanceCard';
import { DepositHistory } from '@/features/billing/components/DepositHistory';
import { getWeekDates } from '@/lib/utils/dates';
import { LogOut, User } from 'lucide-react';
import Link from 'next/link';

export default async function MemberDashboard() {
    const supabase = await createClient();

    // Check authentication
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        redirect('/login');
    }

    // Get user profile
    const { data: profile } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();

    if (!profile) {
        redirect('/login');
    }

    // Get current week dates
    const today = new Date();
    const weekDates = getWeekDates(today);

    // Initialize meal records if needed
    await initializeMealRecords(weekDates);

    // Get meal status for the week
    const { data: meals } = await getMealStatusForWeek(weekDates[0], weekDates[6]);

    // Get financial summary
    const { data: financialData } = await getFinancialSummary();

    // Get deposit history
    const { data: deposits } = await getDepositHistory();

    async function handleSignOut() {
        'use server';
        const supabase = await createClient();
        await supabase.auth.signOut();
        redirect('/login');
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            {/* Header */}
            <header className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            MessMate
                        </h1>
                        <p className="text-sm text-gray-600">Member Dashboard</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <p className="font-semibold">{profile.name}</p>
                            <p className="text-sm text-gray-600">
                                {profile.room_no || 'No room assigned'}
                            </p>
                        </div>
                        <form action={handleSignOut}>
                            <button
                                type="submit"
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                                title="Sign Out"
                            >
                                <LogOut className="w-5 h-5" />
                            </button>
                        </form>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8 space-y-8">
                {/* Financial Summary */}
                {financialData && (
                    <BalanceCard
                        totalDeposits={financialData.totalDeposits}
                        userMills={financialData.userMills}
                        millRate={financialData.millRate}
                        userCost={financialData.userCost}
                        balance={financialData.balance}
                    />
                )}

                {/* Meal Schedule */}
                {meals && meals.length > 0 && (
                    <MealWeekView meals={meals} dates={weekDates} />
                )}

                {/* Deposit History */}
                {deposits && <DepositHistory deposits={deposits} />}

                {/* Help Section */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-xl font-bold mb-4">How It Works</h3>
                    <div className="space-y-3 text-gray-700">
                        <p>
                            <strong>1. Toggle your meals:</strong> Click ON/OFF for each meal
                            you plan to have. Green = ON, Red = OFF.
                        </p>
                        <p>
                            <strong>2. Respect deadlines:</strong> Lunch locks at 10:00 AM,
                            Dinner at 4:00 PM, and tomorrow's Breakfast at 10:00 PM.
                        </p>
                        <p>
                            <strong>3. Track your balance:</strong> Your cost is calculated
                            based on mills consumed × current mill rate.
                        </p>
                        <p>
                            <strong>4. Stay positive:</strong> Keep your balance positive to
                            avoid service suspension.
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}
