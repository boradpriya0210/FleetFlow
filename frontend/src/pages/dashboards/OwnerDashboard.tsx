import React, { useState, useEffect } from 'react';
import { Card, Button, Badge } from '../../components/UI';
import { Truck, Users, DollarSign, Activity, Download, PlusCircle, UserPlus, Wrench } from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    LineChart, Line, ComposedChart
} from 'recharts';
import { formatCurrency, cn } from '../../utils/utils';
import { Modal } from '../../components/Modal';
import { fleetApi } from '../../services/api';

export const OwnerDashboard = ({ stats }: { stats: any }) => {
    // Modals state
    const [isVehicleModalOpen, setVehicleModalOpen] = useState(false);
    const [isDriverModalOpen, setDriverModalOpen] = useState(false);
    const [isServiceModalOpen, setServiceModalOpen] = useState(false);

    // Form states
    const [numVehicles, setNumVehicles] = useState(1);
    const [driverName, setDriverName] = useState('');
    const [driverLicense, setDriverLicense] = useState('');
    const [serviceVehicleId, setServiceVehicleId] = useState('');

    // Active data state
    const [vehicles, setVehicles] = useState<any[]>([]);
    const [drivers, setDrivers] = useState<any[]>([]);

    useEffect(() => {
        fleetApi.getVehicles().then(setVehicles).catch(console.error);
        fleetApi.getDrivers().then(setDrivers).catch(console.error);
    }, []);

    const handleAddVehicle = (e: React.FormEvent) => {
        e.preventDefault();
        // Mocking addition locally
        const newVehicles = Array.from({ length: numVehicles }).map((_, i) => ({
            id: Date.now() + i,
            plateNumber: `NEW-${Math.floor(Math.random() * 9000) + 1000}`,
            type: 'TRUCK',
            status: 'AVAILABLE'
        }));
        setVehicles(prev => [...newVehicles, ...prev]);
        setVehicleModalOpen(false);
        setNumVehicles(1);
    };

    const handleAddDriver = (e: React.FormEvent) => {
        e.preventDefault();
        // Mocking addition locally
        const newDriver = {
            id: Date.now(),
            name: driverName,
            status: 'OFF_DUTY',
            safetyScore: 100
        };
        setDrivers(prev => [newDriver, ...prev]);
        setDriverModalOpen(false);
        setDriverName('');
        setDriverLicense('');
    };

    const handleScheduleService = (e: React.FormEvent) => {
        e.preventDefault();
        // Mocking service locally
        setVehicles(prev => prev.map(v =>
            String(v.id) === serviceVehicleId ? { ...v, status: 'IN_SHOP' } : v
        ));
        setServiceModalOpen(false);
        setServiceVehicleId('');
    };

    if (!stats) return <div className="p-8 text-center text-text-secondary">Loading dashboard...</div>;

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-display font-bold text-white tracking-tight">Executive Overview</h1>
                    <p className="text-text-secondary mt-1">Welcome back, here's your fleet's performance today.</p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <Button variant="gradient" size="md" icon={PlusCircle} onClick={() => setVehicleModalOpen(true)}>Add Vehicle</Button>
                    <Button variant="secondary" size="md" icon={UserPlus} onClick={() => setDriverModalOpen(true)}>Add Driver</Button>
                    <Button variant="outline" className="border-amber-500/50 text-amber-500 hover:bg-amber-500/10 hover:border-amber-500" size="md" icon={Wrench} onClick={() => setServiceModalOpen(true)}>Schedule Service</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Revenue" value={formatCurrency(stats.totalRevenue)} icon={DollarSign} trend="up" trendValue="+12.5%" />
                <StatCard title="Fleet Utilization" value={`${stats.fleetUtilization}%`} icon={Activity} trend="up" trendValue="+4.2%" />
                <StatCard title="Active Units" value={stats.activeTrips} icon={Truck} />
                <StatCard title="Total Personnel" value={drivers.length > 0 ? drivers.length : 38} icon={Users} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <Card title="Vehicle ROI Analytics" subtitle="Revenue generated vs operational expenses">
                        <div className="h-80 w-full mt-6">
                            <ResponsiveContainer width="100%" height={320}>
                                <ComposedChart data={stats.revenueVsExpense}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#D1D5DB', fontSize: 12 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#D1D5DB', fontSize: 12 }} dx={-10} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#111827', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}
                                        itemStyle={{ color: '#E5E7EB' }}
                                    />
                                    <Bar dataKey="revenue" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={20} />
                                    <Line type="monotone" dataKey="expense" stroke="#F43F5E" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                                </ComposedChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>

                    <Card title="Monthly Expenses" subtitle="Operational burn breakdown">
                        <div className="h-80 w-full mt-6">
                            <ResponsiveContainer width="100%" height={320}>
                                <BarChart data={stats.monthlyExpenses}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#D1D5DB', fontSize: 12 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#D1D5DB', fontSize: 12 }} dx={-10} />
                                    <Tooltip
                                        cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                                        contentStyle={{ backgroundColor: '#111827', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}
                                    />
                                    <Bar dataKey="value" fill="#10B981" radius={[6, 6, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card title="Recent Vehicles">
                        <div className="space-y-3">
                            {vehicles.slice(0, 5).map(v => (
                                <div key={v.id} className="flex justify-between items-center p-3 rounded-lg bg-white/[0.02] border border-border">
                                    <div>
                                        <p className="text-sm font-bold text-white">{v.plateNumber}</p>
                                        <p className="text-xs text-text-secondary">{v.type}</p>
                                    </div>
                                    <Badge variant={v.status === 'AVAILABLE' ? 'success' : v.status === 'IN_SHOP' ? 'danger' : 'info'}>
                                        {v.status.replace('_', ' ')}
                                    </Badge>
                                </div>
                            ))}
                            {vehicles.length === 0 && <p className="text-text-muted text-sm text-center py-4">No vehicles yet.</p>}
                        </div>
                    </Card>
                    <Card title="Recent Personnel">
                        <div className="space-y-3">
                            {drivers.slice(0, 5).map(d => (
                                <div key={d.id} className="flex justify-between items-center p-3 rounded-lg bg-white/[0.02] border border-border">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">
                                            {d.name.substring(0, 2).toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-white">{d.name}</p>
                                            <p className="text-xs text-text-secondary">Score: {d.safetyScore}</p>
                                        </div>
                                    </div>
                                    <Badge variant={d.status === 'ON_DUTY' ? 'success' : 'neutral'}>
                                        {d.status.replace('_', ' ')}
                                    </Badge>
                                </div>
                            ))}
                            {drivers.length === 0 && <p className="text-text-muted text-sm text-center py-4">No drivers yet.</p>}
                        </div>
                    </Card>
                </div>
            </div>

            {/* Modals */}
            <Modal isOpen={isVehicleModalOpen} onClose={() => setVehicleModalOpen(false)} title="Add Vehicles">
                <form onSubmit={handleAddVehicle} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Number of Vehicles to Add</label>
                        <input type="number" min="1" max="50" required
                            className="w-full p-2.5 bg-bg border border-border rounded-xl text-sm text-white outline-none focus:border-primary"
                            value={numVehicles} onChange={(e) => setNumVehicles(Number(e.target.value))}
                        />
                    </div>
                    <Button type="submit" variant="primary" className="w-full mt-4">Add {numVehicles > 1 ? `${numVehicles} Vehicles` : 'Vehicle'}</Button>
                </form>
            </Modal>

            <Modal isOpen={isDriverModalOpen} onClose={() => setDriverModalOpen(false)} title="Add New Driver">
                <form onSubmit={handleAddDriver} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Full Name</label>
                        <input type="text" required
                            className="w-full p-2.5 bg-bg border border-border rounded-xl text-sm text-white outline-none focus:border-primary"
                            value={driverName} onChange={(e) => setDriverName(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider">License Number</label>
                        <input type="text" required
                            className="w-full p-2.5 bg-bg border border-border rounded-xl text-sm text-white outline-none focus:border-primary"
                            value={driverLicense} onChange={(e) => setDriverLicense(e.target.value)}
                        />
                    </div>
                    <Button type="submit" variant="primary" className="w-full mt-4">Register Driver</Button>
                </form>
            </Modal>

            <Modal isOpen={isServiceModalOpen} onClose={() => setServiceModalOpen(false)} title="Schedule Vehicle Service">
                <form onSubmit={handleScheduleService} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Select Vehicle</label>
                        <select required
                            className="w-full p-2.5 bg-bg border border-border rounded-xl text-sm text-white outline-none focus:border-primary"
                            value={serviceVehicleId} onChange={(e) => setServiceVehicleId(e.target.value)}
                        >
                            <option value="">Choose a vehicle...</option>
                            {vehicles.filter(v => v.status !== 'IN_SHOP').map(v => (
                                <option key={v.id} value={v.id}>{v.plateNumber} ({v.type})</option>
                            ))}
                        </select>
                    </div>
                    <Button type="submit" variant="primary" className="w-full mt-4 bg-amber-500 hover:bg-amber-600 shadow-amber-500/20">Schedule Maintenance</Button>
                </form>
            </Modal>

        </div>
    );
};

const StatCard = ({ title, value, icon: Icon, trend, trendValue }: any) => (
    <Card className="p-6 group hover:-translate-y-1 transition-all duration-300">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-xs font-medium text-text-secondary uppercase tracking-wider">{title}</p>
                <h3 className="text-2xl font-bold text-white mt-2">{value}</h3>
            </div>
            <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                <Icon className="w-5 h-5 text-primary" />
            </div>
        </div>
    </Card>
);
