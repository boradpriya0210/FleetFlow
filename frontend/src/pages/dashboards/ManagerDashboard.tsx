import React from 'react';
import { Card } from '../../components/UI';
import { AlertCircle, TrendingUp, Truck } from 'lucide-react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';

export const ManagerDashboard = () => {
    const statusData = [
        { name: 'Available', value: 45 },
        { name: 'On Trip', value: 35 },
        { name: 'In Shop', value: 20 },
    ];
    const COLORS = ['#10B981', '#3B82F6', '#F43F5E'];

    const costData = [
        { month: 'Jan', cost: 0.85 },
        { month: 'Feb', cost: 0.82 },
        { month: 'Mar', cost: 0.79 },
        { month: 'Apr', cost: 0.88 },
    ];

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-display font-bold text-white tracking-tight">Manager Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-l-4 border-l-amber-500 hover:border-l-amber-400 transition-colors">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-amber-500/10 rounded-2xl">
                            <AlertCircle className="w-8 h-8 text-amber-500" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-text-secondary uppercase tracking-wider">Maintenance Alerts</p>
                            <h3 className="text-3xl font-bold text-white mt-1">3 Vehicles</h3>
                            <p className="text-xs text-amber-500/80 mt-1">Require immediate attention</p>
                        </div>
                    </div>
                </Card>
                <Card className="border-l-4 border-l-rose-500 hover:border-l-rose-400 transition-colors">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-rose-500/10 rounded-2xl">
                            <AlertCircle className="w-8 h-8 text-rose-500" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-text-secondary uppercase tracking-wider">Compliance Alerts</p>
                            <h3 className="text-3xl font-bold text-white mt-1">2 Drivers</h3>
                            <p className="text-xs text-rose-500/80 mt-1">Hours of Service approaching limit</p>
                        </div>
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card title="Vehicle Status Overview" subtitle="Real-time absolute fleet distribution">
                    <div className="h-80 w-full mt-6">
                        <ResponsiveContainer width="100%" height={320}>
                            <PieChart>
                                <Pie
                                    data={statusData}
                                    cx="50%" cy="50%"
                                    innerRadius={80} outerRadius={110}
                                    paddingAngle={5} dataKey="value" stroke="none"
                                >
                                    {statusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                                    itemStyle={{ color: '#E5E7EB' }}
                                />
                                <Legend verticalAlign="bottom" height={36} iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                <Card title="Cost per KM Trend" subtitle="Average operational cost across active fleet">
                    <div className="h-80 w-full mt-6">
                        <ResponsiveContainer width="100%" height={320}>
                            <LineChart data={costData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#D1D5DB' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#D1D5DB' }} dx={-10} tickFormatter={(val) => `$${val}`} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                                />
                                <Line type="monotone" dataKey="cost" stroke="#8B5CF6" strokeWidth={4} activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>
        </div>
    );
};
