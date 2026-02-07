import Link from "next/link";
import { ArrowRight, Calculator, TrendingUp, Users, Shield } from "lucide-react";

export default function HomePage() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            {/* Hero Section */}
            <div className="container mx-auto px-4 py-16">
                <nav className="flex justify-between items-center mb-16">
                    <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        MessMate
                    </div>
                    <Link
                        href="/login"
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Login
                    </Link>
                </nav>

                <div className="text-center max-w-4xl mx-auto mb-20">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                        Smart Hostel Mess Management
                    </h1>
                    <p className="text-xl text-gray-600 mb-8">
                        Revolutionize your hostel dining with transparent, automated mill
                        system management. Track consumption, manage expenses, and ensure
                        fair cost distribution.
                    </p>
                    <Link
                        href="/signup"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all text-lg font-semibold"
                    >
                        Get Started <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                    <FeatureCard
                        icon={<Calculator className="w-8 h-8 text-blue-600" />}
                        title="Mill System"
                        description="Fair cost distribution based on actual meal consumption with weighted units"
                    />
                    <FeatureCard
                        icon={<TrendingUp className="w-8 h-8 text-purple-600" />}
                        title="Real-time Updates"
                        description="Live meal status tracking and instant mill rate calculations"
                    />
                    <FeatureCard
                        icon={<Users className="w-8 h-8 text-pink-600" />}
                        title="15-Day Rotation"
                        description="Automated manager rotation with seamless stock handover accounting"
                    />
                    <FeatureCard
                        icon={<Shield className="w-8 h-8 text-indigo-600" />}
                        title="Secure & Transparent"
                        description="Complete audit trails with receipt tracking and balance verification"
                    />
                </div>

                {/* Mill System Explanation */}
                <div className="max-w-4xl mx-auto mt-20 p-8 bg-white rounded-2xl shadow-lg">
                    <h2 className="text-3xl font-bold mb-6 text-center">
                        How the Mill System Works
                    </h2>
                    <div className="space-y-4 text-gray-700">
                        <p>
                            The Mill System ensures fair cost distribution among hostel
                            residents based on their actual meal consumption:
                        </p>
                        <div className="grid md:grid-cols-3 gap-6 my-8">
                            <div className="p-4 bg-blue-50 rounded-lg">
                                <div className="text-3xl font-bold text-blue-600 mb-2">
                                    0.5
                                </div>
                                <div className="text-sm text-gray-600">Breakfast Mills</div>
                            </div>
                            <div className="p-4 bg-purple-50 rounded-lg">
                                <div className="text-3xl font-bold text-purple-600 mb-2">
                                    1.0
                                </div>
                                <div className="text-sm text-gray-600">Lunch Mills</div>
                            </div>
                            <div className="p-4 bg-pink-50 rounded-lg">
                                <div className="text-3xl font-bold text-pink-600 mb-2">
                                    1.0
                                </div>
                                <div className="text-sm text-gray-600">Dinner Mills</div>
                            </div>
                        </div>
                        <p className="bg-gray-50 p-4 rounded-lg font-mono text-sm">
                            Mill Rate = (Total Expenses + Utilities + Salaries) / Total Mills
                            Consumed
                        </p>
                        <p>
                            Your cost = Your consumed mills × Mill rate. Simple,
                            transparent, and fair!
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}

function FeatureCard({
    icon,
    title,
    description,
}: {
    icon: React.ReactNode;
    title: string;
    description: string;
}) {
    return (
        <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow">
            <div className="mb-4">{icon}</div>
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p className="text-gray-600 text-sm">{description}</p>
        </div>
    );
}
