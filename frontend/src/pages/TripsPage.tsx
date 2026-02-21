import React, { useState, useEffect } from 'react';
import { Card, Badge, Button } from '../components/UI';
import { fleetApi, tripsApi } from '../services/api';
import { Vehicle, Driver, Trip } from '../types';
import { Route, Search, Plus, MapPin, Calendar, Weight, Truck, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

export const TripsPage = () => {
  const { user } = useAuth();
  const [isCreating, setIsCreating] = useState(false);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    vehicleId: '',
    driverId: '',
    cargoWeight: '',
    origin: '',
    destination: '',
  });

  useEffect(() => {
    Promise.all([
      tripsApi.getTrips(),
      fleetApi.getVehicles(),
      fleetApi.getDrivers()
    ]).then(([t, v, d]) => {
      setTrips(t);
      setVehicles(v);
      setDrivers(d);
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const availableVehicles = vehicles.filter(v => v.status === 'AVAILABLE');
  const availableDrivers = drivers.filter(d => d.status === 'ON_DUTY');

  const handleCreateTrip = (e: React.FormEvent) => {
    e.preventDefault();

    const vehicle = vehicles.find(v => String(v.id) === formData.vehicleId);
    if (vehicle && Number(formData.cargoWeight) > vehicle.capacity) {
      toast.error(`Overweight! Vehicle capacity is ${vehicle.capacity}kg`);
      return;
    }

    toast.success('Trip created successfully!');
    setIsCreating(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'DRAFT': return <Badge variant="warning">Draft</Badge>;
      case 'DISPATCHED': return <Badge variant="info">Dispatched</Badge>;
      case 'COMPLETED': return <Badge variant="success">Completed</Badge>;
      case 'CANCELLED': return <Badge variant="danger">Cancelled</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Trip Management</h1>
          <p className="text-text-secondary mt-1">Track and dispatch fleet operations.</p>
        </div>
        {user?.role === 'DISPATCHER' && (
          <Button variant="gradient" icon={Plus} onClick={() => setIsCreating(true)}>New Trip</Button>
        )}
      </div>

      {isCreating && (
        <Card title="Create New Trip" className="animate-in fade-in slide-in-from-top-4 duration-300">
          <form onSubmit={handleCreateTrip} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-secondary">Select Vehicle</label>
              <select
                required
                className="w-full p-2.5 bg-bg border border-border rounded-xl text-white outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                value={formData.vehicleId}
                onChange={e => setFormData({ ...formData, vehicleId: e.target.value })}
              >
                <option value="" className="bg-card">Choose an available vehicle...</option>
                {availableVehicles.map(v => (
                  <option key={v.id} value={v.id} className="bg-card">{v.plateNumber} ({v.model}) - {v.capacity}kg cap</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-text-secondary">Select Driver</label>
              <select
                required
                className="w-full p-2.5 bg-bg border border-border rounded-xl text-white outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                value={formData.driverId}
                onChange={e => setFormData({ ...formData, driverId: e.target.value })}
              >
                <option value="" className="bg-card">Choose an on-duty driver...</option>
                {availableDrivers.map(d => (
                  <option key={d.id} value={d.id} className="bg-card">{d.name} (Score: {d.safetyScore})</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-text-secondary">Cargo Weight (kg)</label>
              <input
                type="number"
                required
                className="w-full p-2.5 bg-bg border border-border rounded-xl text-white outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="Enter weight..."
                value={formData.cargoWeight}
                onChange={e => setFormData({ ...formData, cargoWeight: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-text-secondary">Origin</label>
              <input
                type="text"
                required
                className="w-full p-2.5 bg-bg border border-border rounded-xl text-white outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="Pick-up location..."
                value={formData.origin}
                onChange={e => setFormData({ ...formData, origin: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-text-secondary">Destination</label>
              <input
                type="text"
                required
                className="w-full p-2.5 bg-bg border border-border rounded-xl text-white outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="Drop-off location..."
                value={formData.destination}
                onChange={e => setFormData({ ...formData, destination: e.target.value })}
              />
            </div>

            <div className="md:col-span-2 flex justify-end gap-3 pt-4">
              <Button variant="outline" type="button" onClick={() => setIsCreating(false)}>Cancel</Button>
              <Button variant="gradient" type="submit">Dispatch Trip</Button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4">
        {trips.map((trip) => (
          <div key={trip.id}>
            <Card className="hover:border-primary/40 transition-all cursor-pointer group">
              <div className="flex flex-col md:flex-row justify-between gap-6">
                <div className="flex gap-5">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-lg shadow-primary/5">
                    <Route className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-bold text-white">Trip #{trip.id}</h3>
                      {getStatusBadge(trip.status)}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-2 text-sm text-text-secondary">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span className="font-medium">{trip.origin}</span>
                        <span className="mx-1">→</span>
                        <span className="font-medium">{trip.destination}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span>Started: {trip.startTime ? new Date(trip.startTime).toLocaleDateString() : 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col md:items-end justify-center gap-3">
                  <div className="flex gap-4 text-xs font-medium text-text-secondary">
                    <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded-lg border border-white/5">
                      <Truck className="w-3.5 h-3.5 text-primary" />
                      <span>{trip.vehicleId}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded-lg border border-white/5">
                      <User className="w-3.5 h-3.5 text-primary" />
                      <span>{trip.driverId}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded-lg border border-white/5">
                      <Weight className="w-3.5 h-3.5 text-primary" />
                      <span>{trip.cargoWeight.toLocaleString()} kg</span>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-1">
                    <Button size="sm" variant="outline">Details</Button>
                    {trip.status === 'DISPATCHED' && user?.role === 'DRIVER' && (
                      <Button size="sm" variant="gradient">Complete Trip</Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};
