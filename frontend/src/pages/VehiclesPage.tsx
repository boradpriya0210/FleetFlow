import React, { useState, useEffect } from 'react';
import { Card, Badge, Button } from '../components/UI';
import { Modal } from '../components/Modal';
import { fleetApi } from '../services/api';
import { Truck, Search, Filter, Plus, MoreVertical } from 'lucide-react';
import { Vehicle } from '../types';

export const VehiclesPage = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [numVehicles, setNumVehicles] = useState(1);

  const handleAddVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    const newVehicles = Array.from({ length: numVehicles }).map((_, i) => ({
      id: `NEW-${Date.now()}-${i}`,
      plateNumber: `NEW-${Math.floor(Math.random() * 9000) + 1000}`,
      type: 'TRUCK',
      status: 'AVAILABLE',
      capacity: 5000,
      currentOdometer: 0,
      model: 'New Added Model',
      driverId: null,
      telematicsId: null
    }));
    setVehicles(prev => [...newVehicles, ...prev] as any);
    setIsModalOpen(false);
    setNumVehicles(1);
  };

  useEffect(() => {
    fleetApi.getVehicles()
      .then(setVehicles)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredVehicles = vehicles.filter(v => {
    const matchesSearch = v.plateNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'ALL' || v.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'AVAILABLE': return <Badge variant="success">Available</Badge>;
      case 'IN_SHOP': return <Badge variant="danger">In Shop</Badge>;
      case 'ON_TRIP': return <Badge variant="info">On Trip</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Fleet Vehicles</h1>
          <p className="text-text-secondary mt-1">Manage and monitor your vehicle fleet status.</p>
        </div>
        <Button variant="gradient" icon={Plus} onClick={() => setIsModalOpen(true)}>Add Vehicle</Button>
      </div>

      <Card className="p-0">
        <div className="p-4 border-b border-border flex flex-col md:flex-row gap-4 justify-between items-center bg-white/[0.02]">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search by plate or model..."
              className="w-full pl-10 pr-4 py-2.5 bg-bg border border-border rounded-xl text-sm text-white outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <select
              className="px-4 py-2.5 bg-bg border border-border rounded-xl text-sm text-white outline-none focus:ring-2 focus:ring-primary/50 transition-all cursor-pointer"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="ALL" className="bg-card">All Types</option>
              <option value="TRUCK" className="bg-card">Trucks</option>
              <option value="VAN" className="bg-card">Vans</option>
            </select>
            <Button variant="outline" icon={Filter}>Filters</Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/[0.01] border-b border-border">
                <th className="px-6 py-4 text-[10px] font-bold text-text-secondary uppercase tracking-widest">Vehicle Details</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-secondary uppercase tracking-widest">Type</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-secondary uppercase tracking-widest">Capacity</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-secondary uppercase tracking-widest">Odometer</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-secondary uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-secondary uppercase tracking-widest"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredVehicles.map((v) => (
                <tr key={v.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                        <Truck className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">{v.plateNumber}</p>
                        <p className="text-xs text-text-secondary mt-0.5">{v.model}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-sm text-text-secondary font-medium">{v.type}</td>
                  <td className="px-6 py-5 text-sm text-text-secondary font-medium">{v.capacity.toLocaleString()} kg</td>
                  <td className="px-6 py-5 text-sm text-text-secondary font-medium">{v.currentOdometer.toLocaleString()} km</td>
                  <td className="px-6 py-5">
                    {getStatusBadge(v.status)}
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="p-2 hover:bg-white/5 rounded-lg transition-colors text-text-secondary hover:text-white">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Vehicles">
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
    </div>
  );
};
