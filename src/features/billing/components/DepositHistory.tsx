import { formatCurrency } from '@/lib/utils/calculations';
import { formatDate } from '@/lib/utils/dates';
import { Receipt } from 'lucide-react';

interface Deposit {
    id: string;
    amount: number;
    date: string;
    created_at: string;
    recorded_by_user?: { name: string } | null;
}

interface DepositHistoryProps {
    deposits: Deposit[];
}

export function DepositHistory({ deposits }: DepositHistoryProps) {
    if (deposits.length === 0) {
        return (
            <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold mb-4">Deposit History</h2>
                <div className="text-center py-12 text-gray-500">
                    <Receipt className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No deposits recorded yet</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Receipt className="w-6 h-6 text-blue-600" />
                Deposit History
            </h2>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b-2">
                            <th className="text-left py-3 px-2">Date</th>
                            <th className="text-right py-3 px-2">Amount</th>
                            <th className="text-left py-3 px-2">Recorded By</th>
                        </tr>
                    </thead>
                    <tbody>
                        {deposits.map((deposit) => (
                            <tr key={deposit.id} className="border-b hover:bg-gray-50">
                                <td className="py-3 px-2">
                                    <div className="text-sm font-medium">{formatDate(deposit.date)}</div>
                                    <div className="text-xs text-gray-500">
                                        {formatDate(deposit.created_at)}
                                    </div>
                                </td>
                                <td className="py-3 px-2 text-right">
                                    <span className="font-bold text-green-600">
                                        +{formatCurrency(deposit.amount)}
                                    </span>
                                </td>
                                <td className="py-3 px-2">
                                    <span className="text-sm text-gray-600">
                                        {deposit.recorded_by_user?.name || 'System'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-700">
                    <strong>Total Deposits:</strong>{' '}
                    {formatCurrency(deposits.reduce((sum, d) => sum + Number(d.amount), 0))}
                </p>
            </div>
        </div>
    );
}
