import { formatCurrency, formatMillRate } from '@/lib/utils/calculations';
import { Calculator, Wallet, TrendingUp, TrendingDown } from 'lucide-react';

interface BalanceCardProps {
    totalDeposits: number;
    userMills: number;
    millRate: number;
    userCost: number;
    balance: number;
}

export function BalanceCard({
    totalDeposits,
    userMills,
    millRate,
    userCost,
    balance,
}: BalanceCardProps) {
    const isPositive = balance >= 0;

    return (
        <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Wallet className="w-6 h-6 text-blue-600" />
                Financial Summary
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Current Balance */}
                <div className={`p-5 rounded-lg ${isPositive ? 'bg-green-50' : 'bg-red-50'}`}>
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">Current Balance</p>
                            <p className={`text-3xl font-bold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                                {formatCurrency(balance)}
                            </p>
                        </div>
                        {isPositive ? (
                            <TrendingUp className="w-8 h-8 text-green-600" />
                        ) : (
                            <TrendingDown className="w-8 h-8 text-red-600" />
                        )}
                    </div>
                    {!isPositive && (
                        <p className="text-xs text-red-600 mt-2">
                            Please top up your deposit to avoid service suspension
                        </p>
                    )}
                </div>

                {/* Total Deposits */}
                <div className="p-5 rounded-lg bg-blue-50">
                    <p className="text-sm text-gray-600 mb-1">Total Deposits</p>
                    <p className="text-3xl font-bold text-blue-600">
                        {formatCurrency(totalDeposits)}
                    </p>
                </div>

                {/* Mills Consumed */}
                <div className="p-5 rounded-lg bg-purple-50">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">Mills Consumed</p>
                            <p className="text-3xl font-bold text-purple-600">
                                {userMills.toFixed(1)}
                            </p>
                        </div>
                        <Calculator className="w-8 h-8 text-purple-600" />
                    </div>
                </div>

                {/* Estimated Cost */}
                <div className="p-5 rounded-lg bg-orange-50">
                    <p className="text-sm text-gray-600 mb-1">Estimated Cost</p>
                    <p className="text-3xl font-bold text-orange-600">
                        {formatCurrency(userCost)}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                        {userMills.toFixed(1)} mills × {formatCurrency(millRate)}/mill
                    </p>
                </div>
            </div>

            {/* Mill Rate Information */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-sm text-gray-600">Current Mill Rate</p>
                        <p className="text-xl font-bold text-gray-800">
                            {formatCurrency(millRate)}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                            Per mill unit (updates in real-time as expenses are added)
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-gray-600">Mill Calculation</p>
                        <p className="text-xs text-gray-500 mt-1">
                            Breakfast = 0.5 mills
                        </p>
                        <p className="text-xs text-gray-500">
                            Lunch = 1.0 mills
                        </p>
                        <p className="text-xs text-gray-500">
                            Dinner = 1.0 mills
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
