import React, { useState, useEffect } from 'react';
import { Card, Badge, Button } from '../components/UI';
import { Modal } from '../components/Modal';
import { fleetApi } from '../services/api';
import { Driver } from '../types';
import { Users, Search, Filter, Plus, MoreVertical, Star } from 'lucide-react';
import { cn } from '../lib/utils';

export const DriversPage = () => {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [driverName, setDriverName] = useState('');
  const [driverLicense, setDriverLicense] = useState('');

  const handleAddDriver = (e: React.FormEvent) => {
    e.preventDefault();
    const newDriver = {
      id: `D-${Date.now()}`,
      name: driverName,
      licenseNumber: driverLicense,
      status: 'OFF_DUTY',
      safetyScore: 100,
      contactNumber: 'New',
      availableHours: 40
    };
    setDrivers(prev => [newDriver, ...prev] as any);
    setIsModalOpen(false);
    setDriverName('');
    setDriverLicense('');
  };

  useEffect(() => {
    fleetApi.getDrivers()
      .then(setDrivers)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredDrivers = drivers.filter(d =>
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.licenseNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ON_DUTY': return <Badge variant="success">On Duty</Badge>;
      case 'OFF_DUTY': return <Badge variant="neutral">Off Duty</Badge>;
      case 'ON_TRIP': return <Badge variant="info">On Trip</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Driver Management</h1>
          <p className="text-text-secondary mt-1">Monitor driver performance and availability.</p>
        </div>
        <Button variant="gradient" icon={Plus} onClick={() => setIsModalOpen(true)}>Add Driver</Button>
      </div>

      <Card className="p-0">
        <div className="p-4 border-b border-border flex justify-between items-center bg-white/[0.02]">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search by name or license..."
              className="w-full pl-10 pr-4 py-2.5 bg-bg border border-border rounded-xl text-sm text-white outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" icon={Filter}>Filter</Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/[0.01] border-b border-border">
                <th className="px-6 py-4 text-[10px] font-bold text-text-secondary uppercase tracking-widest">Driver</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-secondary uppercase tracking-widest">License</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-secondary uppercase tracking-widest">Safety Score</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-secondary uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-secondary uppercase tracking-widest"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredDrivers.map((d) => (
                <tr key={d.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${d.name}`}
                          alt={d.name}
                          className="w-10 h-10 rounded-xl border border-white/10 group-hover:scale-110 transition-transform"
                        />
                        <div className={cn(
                          "absolute -bottom-1 -right-1 w-3 h-3 border-2 border-card rounded-full",
                          d.status === 'ON_DUTY' ? 'bg-emerald-500' : d.status === 'ON_TRIP' ? 'bg-primary' : 'bg-text-muted'
                        )} />
                      </div>
                      <div>
                        <p className="font-semibold text-white">{d.name}</p>
                        <p className="text-xs text-text-secondary mt-0.5">ID: {d.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-sm text-text-secondary font-medium">{d.licenseNumber}</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-1.5">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span className="font-bold text-white">{d.safetyScore}</span>
                      <span className="text-text-secondary text-xs">/100</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    {getStatusBadge(d.status)}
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Driver">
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
    </div>
  );
};
