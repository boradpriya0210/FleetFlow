import React, { useState, useEffect } from 'react';
import { Card, Button, Badge } from '../../components/UI';
import { Truck, Clock, MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import { tripsApi } from '../../services/api';
import { Trip } from '../../types';

export const DriverDashboard = () => {
    const [assignedTrips, setAssignedTrips] = useState<Trip[]>([]);
    const [tripHistory, setTripHistory] = useState<Trip[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [successText, setSuccessText] = useState('');

    useEffect(() => {
        fetchDriverData();
    }, []);

    const fetchDriverData = async () => {
        try {
            setLoading(true);
            // Fetch assigned trips and trip history
            const [assigned, history] = await Promise.all([
                tripsApi.getAssignedTrips(),
                tripsApi.getMyTrips()
            ]);
            setAssignedTrips(assigned);
            setTripHistory(history);
        } catch (err: any) {
            console.error('Error fetching driver data:', err);
            setError('Failed to load driver data. Please try again.');
            // Use mock data as fallback for demo
            setAssignedTrips([
                {
                    id: '1',
                    vehicleId: '1',
                    driverId: '1',
                    customerId: '1',
                    status: 'DISPATCHED',
                    cargoWeight: 5000,
                    origin: 'New York, NY',
                    destination: 'Chicago, IL',
                    startTime: new Date().toISOString(),
                    startOdometer: 50000
                }
            ]);
            setTripHistory([
                { id: '2', vehicleId: '1', driverId: '1', customerId: '1', status: 'COMPLETED', cargoWeight: 3000, origin: 'Boston, MA', destination: 'New York, NY', startTime: '2024-03-18T08:00:00Z', endTime: '2024-03-18T14:00:00Z', startOdometer: 48000, endOdometer: 48215 },
                { id: '3', vehicleId: '1', driverId: '1', customerId: '1', status: 'COMPLETED', cargoWeight: 4500, origin: 'Philadelphia, PA', destination: 'Boston, MA', startTime: '2024-03-16T07:00:00Z', endTime: '2024-03-16T13:00:00Z', startOdometer: 47695, endOdometer: 48000 },
                { id: '4', vehicleId: '1', driverId: '1', customerId: '1', status: 'COMPLETED', cargoWeight: 2500, origin: 'Baltimore, MD', destination: 'Philadelphia, PA', startTime: '2024-03-15T09:00:00Z', endTime: '2024-03-15T12:00:00Z', startOdometer: 47589, endOdometer: 47695 },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleAcceptTrip = async (tripId: string) => {
        try {
            await tripsApi.acceptTrip(parseInt(tripId));
            setSuccessText("Delivery accepted successfully! You can now start the trip.");
            setTimeout(() => setSuccessText(''), 4000);
            fetchDriverData();
        } catch (err: any) {
            console.error('Error accepting trip:', err);
            setError('Failed to accept delivery. Please try again.');
            setTimeout(() => setError(''), 4000);
        }
    };

    const handleStartTrip = (tripId: string) => {
        // This would update the trip status to IN_PROGRESS
        setSuccessText("Trip started successfully. Drive safely!");
        setTimeout(() => setSuccessText(''), 4000);
    };

    const handleCompleteTrip = (tripId: string) => {
        const odometer = window.prompt("Please enter the final odometer reading (km):");
        if (odometer) {
            setSuccessText(`Trip completed! Final Odometer: ${odometer} km. Great job.`);
            setTimeout(() => setSuccessText(''), 5000);
        }
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
        });
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'DISPATCHED':
                return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Dispatched</Badge>;
            case 'IN_PROGRESS':
                return <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">In Progress</Badge>;
            case 'COMPLETED':
                return <Badge variant="success">Completed</Badge>;
            default:
                return <Badge>{status}</Badge>;
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-display font-bold text-white tracking-tight">Driver Portal</h1>
                {successText && (
                    <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-sm font-medium animate-in fade-in duration-300">
                        {successText}
                    </div>
                )}
                {error && (
                    <div className="px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm font-medium animate-in fade-in duration-300">
                        {error}
                    </div>
                )}
            </div>

            {/* Assigned Deliveries Section */}
            <div>
                <h2 className="text-xl font-bold text-white mb-4">Assigned Deliveries</h2>
                {loading ? (
                    <Card className="p-6">
                        <p className="text-text-secondary">Loading assignments...</p>
                    </Card>
                ) : assignedTrips.length === 0 ? (
                    <Card className="p-6 bg-primary border-none">
                        <div className="flex items-center gap-3 text-text-secondary">
                            <AlertCircle className="w-5 h-5" />
                            <p>No deliveries assigned to you at the moment.</p>
                        </div>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        {assignedTrips.map((trip) => (
                            <div key={trip.id}>
                                <Card className="bg-primary text-white border-none shadow-xl shadow-primary/20">
                                    <div className="flex flex-col md:flex-row justify-between gap-6">
                                        <div className="space-y-4">
                                            <div className="flex items-center gap-2">
                                                {getStatusBadge(trip.status)}
                                                <span className="text-white/80 text-sm font-medium">Trip #{trip.id}</span>
                                            </div>
                                            <h2 className="text-3xl font-bold tracking-tight">{trip.origin} → {trip.destination}</h2>
                                            <div className="flex items-center gap-6 text-white/80">
                                                <div className="flex items-center gap-2">
                                                    <Truck className="w-4 h-4" />
                                                    <span className="text-sm">Cargo: {trip.cargoWeight} kg</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Clock className="w-4 h-4" />
                                                    <span className="text-sm">Dispatched: {formatDate(trip.startTime)}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-3 justify-center min-w-[200px]">
                                            <Button 
                                                className="bg-white text-primary hover:bg-white/90 font-bold w-full h-12" 
                                                onClick={() => handleAcceptTrip(trip.id)}
                                            >
                                                Accept Delivery
                                            </Button>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="p-6 lg:col-span-1">
                    <p className="text-xs font-medium text-text-secondary uppercase tracking-wider">My Safety Score</p>
                    <div className="flex items-end gap-2 mt-2">
                        <h3 className="text-5xl font-bold text-white tracking-tighter">98</h3>
                        <span className="text-emerald-400 text-sm font-bold mb-2">Excellent</span>
                    </div>
                    <div className="w-full bg-white/5 h-3 rounded-full mt-6">
                        <div className="bg-emerald-500 h-3 rounded-full" style={{ width: '98%', boxShadow: '0 0 12px rgba(16,185,129,0.5)' }} />
                    </div>
                    <p className="text-xs text-text-muted mt-4">Top 5% of fleet drivers this month.</p>
                </Card>

                <Card title="Trip History" className="lg:col-span-2">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-border">
                                    <th className="pb-3 text-xs font-semibold text-text-secondary uppercase tracking-wider pl-4">Route</th>
                                    <th className="pb-3 text-xs font-semibold text-text-secondary uppercase tracking-wider">Date</th>
                                    <th className="pb-3 text-xs font-semibold text-text-secondary uppercase tracking-wider">Cargo</th>
                                    <th className="pb-3 text-xs font-semibold text-text-secondary uppercase tracking-wider pr-4">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {tripHistory.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="py-4 text-center text-text-secondary text-sm">
                                            No trip history available.
                                        </td>
                                    </tr>
                                ) : (
                                    tripHistory.map((trip) => (
                                        <tr key={trip.id} className="hover:bg-white/[0.02] transition-colors">
                                            <td className="py-4 pl-4 font-medium text-white text-sm">{trip.origin} → {trip.destination}</td>
                                            <td className="py-4 text-text-secondary text-sm">{formatDate(trip.startTime)}</td>
                                            <td className="py-4 text-text-secondary text-sm">{trip.cargoWeight} kg</td>
                                            <td className="py-4 pr-4">
                                                {getStatusBadge(trip.status)}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>
        </div>
    );
};
