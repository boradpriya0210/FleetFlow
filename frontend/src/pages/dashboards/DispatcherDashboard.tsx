import React, { useState, useEffect } from 'react';
import { Card, Button, Badge } from '../../components/UI';
import { PlusCircle, MapPin } from 'lucide-react';
import { fleetApi, tripsApi } from '../../services/api';
import { Vehicle, Driver, Trip } from '../../types';

export const DispatcherDashboard = () => {
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [drivers, setDrivers] = useState<Driver[]>([]);
    const [trips, setTrips] = useState<Trip[]>([]);
    const [loading, setLoading] = useState(true);
    const [errorText, setErrorText] = useState('');
    const [successText, setSuccessText] = useState('');

    const [formData, setFormData] = useState({
        vehicleId: '',
        driverId: '',
        cargoWeight: '',
        origin: '',
        destination: '',
    });

    useEffect(() => {
        Promise.all([
            fleetApi.getVehicles(),
            fleetApi.getDrivers(),
            tripsApi.getTrips()
        ]).then(([v, d, t]) => {
            setVehicles(v);
            setDrivers(d);
            setTrips(t);
        }).catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const availableVehicles = vehicles.filter(v => v.status === 'AVAILABLE');
    const availableDrivers = drivers.filter(d => d.status === 'ON_DUTY' || d.status === 'OFF_DUTY'); // Treating OFF_DUTY as available for dispatch

    const handleDispatch = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorText('');

        const vehicle = availableVehicles.find(v => String(v.id) === formData.vehicleId);
        if (vehicle && Number(formData.cargoWeight) > vehicle.capacity) {
            setErrorText(`Overweight Error: Cargo (${formData.cargoWeight}kg) exceeds vehicle capacity (${vehicle.capacity}kg)`);
            return;
        }

        try {
            // Logic for dispatching
            setSuccessText("Trip successfully dispatched!");
            setFormData({ vehicleId: '', driverId: '', cargoWeight: '', origin: '', destination: '' });
            setTimeout(() => setSuccessText(''), 3000);
        } catch {
            setErrorText("Failed to dispatch trip");
        }
    };

    const handleSaveDraft = (e: React.MouseEvent) => {
        e.preventDefault();
        setSuccessText("Trip saved as draft.");
        setTimeout(() => setSuccessText(''), 3000);
    };

    const handleLoadBooking = (booking: any) => {
        setFormData(prev => ({
            ...prev,
            cargoWeight: booking.weight,
            origin: booking.origin,
            destination: booking.dest
        }));
        setSuccessText("Booking loaded into dispatch form.");
        setTimeout(() => setSuccessText(''), 3000);
    };

    if (loading) return <div className="p-8 text-center text-text-secondary">Loading Dispatch Center...</div>;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-display font-bold text-white tracking-tight">Dispatch Center</h1>
                {successText && (
                    <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-sm font-medium animate-in fade-in duration-300">
                        {successText}
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <Card className="border-t-4 border-t-primary" title="Create New Trip">
                        <form className="space-y-5" onSubmit={handleDispatch}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Assign Vehicle</label>
                                    <select
                                        required
                                        className="w-full p-2.5 bg-bg border border-border rounded-xl text-sm text-white outline-none focus:border-primary"
                                        value={formData.vehicleId}
                                        onChange={(e) => setFormData({ ...formData, vehicleId: e.target.value })}
                                    >
                                        <option value="">Select an available vehicle...</option>
                                        {availableVehicles.map(v => (
                                            <option key={v.id} value={v.id}>{v.plateNumber} ({v.capacity}kg cap)</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Assign Driver</label>
                                    <select
                                        required
                                        className="w-full p-2.5 bg-bg border border-border rounded-xl text-sm text-white outline-none focus:border-primary"
                                        value={formData.driverId}
                                        onChange={(e) => setFormData({ ...formData, driverId: e.target.value })}
                                    >
                                        <option value="">Select an available driver...</option>
                                        {availableDrivers.map(d => (
                                            <option key={d.id} value={d.id}>{d.name} (Score: {d.safetyScore})</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Cargo Weight (kg)</label>
                                <input
                                    type="number" required
                                    className="w-full p-2.5 bg-bg border border-border rounded-xl text-sm text-white outline-none focus:border-primary placeholder:text-text-muted"
                                    placeholder="Enter total cargo weight"
                                    value={formData.cargoWeight}
                                    onChange={(e) => setFormData({ ...formData, cargoWeight: e.target.value })}
                                />
                                {errorText && <p className="text-rose-500 text-xs mt-1 font-semibold">{errorText}</p>}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Origin</label>
                                    <input type="text" required className="w-full p-2.5 bg-bg border border-border rounded-xl text-sm text-white outline-none focus:border-primary" value={formData.origin} onChange={(e) => setFormData({ ...formData, origin: e.target.value })} />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Destination</label>
                                    <input type="text" required className="w-full p-2.5 bg-bg border border-border rounded-xl text-sm text-white outline-none focus:border-primary" value={formData.destination} onChange={(e) => setFormData({ ...formData, destination: e.target.value })} />
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-border">
                                <Button type="button" variant="outline" onClick={handleSaveDraft}>Save as Draft</Button>
                                <Button type="submit" variant="primary" icon={PlusCircle}>Dispatch Trip</Button>
                            </div>
                        </form>
                    </Card>

                    <Card title="Available Assets Overview">
                        <div className="flex gap-4">
                            <div className="flex-1 p-4 bg-white/[0.02] border border-border rounded-xl">
                                <h4 className="text-text-secondary text-sm font-medium">Ready Vehicles</h4>
                                <p className="text-2xl font-bold text-white mt-1">{availableVehicles.length}</p>
                            </div>
                            <div className="flex-1 p-4 bg-white/[0.02] border border-border rounded-xl">
                                <h4 className="text-text-secondary text-sm font-medium">Available Drivers</h4>
                                <p className="text-2xl font-bold text-white mt-1">{availableDrivers.length}</p>
                            </div>
                        </div>
                    </Card>
                </div>

                <Card title="Pending Customer Bookings">
                    <div className="space-y-4">
                        {[1, 2].map(i => (
                            <div key={i} className="p-4 rounded-xl border border-border bg-white/[0.02] space-y-3">
                                <div className="flex justify-between items-start">
                                    <Badge variant="warning">Pending</Badge>
                                    <span className="text-[10px] text-text-muted">2h ago</span>
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-white">Cargo: Logistics Freight</p>
                                    <p className="text-xs text-text-secondary mt-1">Weight: 14000kg</p>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-text-secondary">
                                    <MapPin className="w-3 h-3 text-primary" />
                                    <span>Seattle → Portland</span>
                                </div>
                                <Button size="sm" variant="outline" className="w-full" onClick={() => handleLoadBooking({ weight: '14000', origin: 'Seattle', dest: 'Portland' })}>Load into Form</Button>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};
