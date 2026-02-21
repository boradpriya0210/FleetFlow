import React, { useState } from 'react';
import { Card, Button, Badge } from '../../components/UI';
import { Truck, MapPin, PlusCircle, CheckCircle } from 'lucide-react';

export const CustomerDashboard = () => {
    const [showSuccess, setShowSuccess] = useState(false);

    const handleBookingSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    };

    const handleTrackShipment = (id: string) => {
        alert(`Location update for Order #${id}: Currently en route on I-95 North.`);
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-display font-bold text-white tracking-tight">Customer Portal</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card title="Book a Vehicle" className="lg:col-span-1 border-t-4 border-t-primary">
                    <form className="space-y-5" onSubmit={handleBookingSubmit}>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Vehicle Type</label>
                            <select className="w-full p-2.5 bg-bg border border-border rounded-xl text-sm text-white outline-none focus:border-primary transition-colors">
                                <option value="VAN">Van (up to 3.5t)</option>
                                <option value="MEDIUM_TRUCK">Medium Truck (10t-20t)</option>
                                <option value="HEAVY_TRUCK">Heavy Truck (20t+)</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Cargo Weight (kg)</label>
                            <input type="number" required min="1" className="w-full p-2.5 bg-bg border border-border rounded-xl text-sm text-white outline-none focus:border-primary transition-colors placeholder:text-text-muted" placeholder="e.g. 1500" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Origin</label>
                            <input type="text" required className="w-full p-2.5 bg-bg border border-border rounded-xl text-sm text-white outline-none focus:border-primary transition-colors" placeholder="Pickup Address" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Destination</label>
                            <input type="text" required className="w-full p-2.5 bg-bg border border-border rounded-xl text-sm text-white outline-none focus:border-primary transition-colors" placeholder="Delivery Address" />
                        </div>

                        <Button type="submit" variant="primary" className="w-full py-3" icon={PlusCircle}>Confirm Booking</Button>

                        {showSuccess && (
                            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-2 text-emerald-400 text-sm">
                                <CheckCircle className="w-4 h-4" />
                                Booking placed successfully!
                            </div>
                        )}
                    </form>
                </Card>

                <div className="lg:col-span-2 space-y-6">
                    <Card title="Active & Recent Bookings">
                        <div className="space-y-4">
                            {[
                                { id: '1', status: 'IN_TRANSIT', origin: 'New York, NY', dest: 'Chicago, IL', type: 'HEAVY_TRUCK', weight: '22000' },
                                { id: '2', status: 'DELIVERED', origin: 'Miami, FL', dest: 'Atlanta, GA', type: 'VAN', weight: '1200' },
                            ].map((booking, i) => (
                                <div key={booking.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-2xl border border-border bg-white/[0.01] hover:bg-white/[0.03] transition-all gap-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                                            <Truck className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <div className="flex gap-2 items-center">
                                                <p className="font-bold text-white text-lg">Order #{booking.id}590</p>
                                                <Badge variant={booking.status === 'IN_TRANSIT' ? 'info' : 'success'}>
                                                    {booking.status === 'IN_TRANSIT' ? 'In Transit' : 'Delivered'}
                                                </Badge>
                                            </div>
                                            <p className="text-sm text-text-secondary mt-1">{booking.type.replace('_', ' ')} • {booking.weight}kg</p>
                                            <div className="flex items-center gap-2 text-xs text-text-muted mt-2">
                                                <MapPin className="w-3 h-3 text-primary" />
                                                <span>{booking.origin} → {booking.dest}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right shrink-0 flex sm:flex-col gap-2 justify-between w-full sm:w-auto">
                                        <Button variant="outline" size="sm" onClick={() => handleTrackShipment(booking.id + '590')}>Track Shipment</Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};
