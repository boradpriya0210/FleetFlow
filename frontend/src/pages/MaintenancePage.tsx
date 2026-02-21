import React from 'react';
import { Card, Badge, Button } from '../components/UI';
import { Modal } from '../components/Modal';
import { useState } from 'react';
import { Wrench, Calendar, Clock, AlertTriangle, CheckCircle2, Truck } from 'lucide-react';

const maintenanceRecords = [
  { id: 'M-101', vehicle: 'ABC-1234', type: 'Engine Oil Change', date: '2024-03-15', cost: 450, status: 'COMPLETED' },
  { id: 'M-102', vehicle: 'DEF-9012', type: 'Brake Pad Replacement', date: '2024-03-22', cost: 1200, status: 'SCHEDULED' },
  { id: 'M-103', vehicle: 'XYZ-5678', type: 'Tire Rotation', date: '2024-03-10', cost: 200, status: 'COMPLETED' },
  { id: 'M-104', vehicle: 'GHI-3456', type: 'Annual Inspection', date: '2024-03-25', cost: 800, status: 'OVERDUE' },
];

export const MaintenancePage = () => {
  const [records, setRecords] = useState(maintenanceRecords);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [vehicleId, setVehicleId] = useState('');

  const handleScheduleService = (e: React.FormEvent) => {
    e.preventDefault();
    const newRecord = {
      id: `M-${Math.floor(Math.random() * 900) + 100}`,
      vehicle: vehicleId || 'SYS-0000',
      type: 'Routine Maintenance',
      date: new Date().toISOString().split('T')[0],
      cost: 0,
      status: 'SCHEDULED'
    };
    setRecords(prev => [newRecord, ...prev]);
    setIsModalOpen(false);
    setVehicleId('');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Maintenance Schedule</h1>
          <p className="text-text-secondary mt-1">Track and manage vehicle repairs and service intervals.</p>
        </div>
        <Button variant="gradient" icon={Wrench} onClick={() => setIsModalOpen(true)}>Schedule Service</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 border-l-4 border-l-rose-500">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-rose-500/10 rounded-xl">
              <AlertTriangle className="w-6 h-6 text-rose-500" />
            </div>
            <div>
              <p className="text-xs font-medium text-text-secondary uppercase tracking-wider">Overdue Services</p>
              <h3 className="text-2xl font-bold text-white mt-1">1 Vehicle</h3>
            </div>
          </div>
        </Card>
        <Card className="p-6 border-l-4 border-l-amber-500">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-500/10 rounded-xl">
              <Clock className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <p className="text-xs font-medium text-text-secondary uppercase tracking-wider">Upcoming (7 days)</p>
              <h3 className="text-2xl font-bold text-white mt-1">3 Vehicles</h3>
            </div>
          </div>
        </Card>
        <Card className="p-6 border-l-4 border-l-emerald-500">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 rounded-xl">
              <CheckCircle2 className="w-6 h-6 text-emerald-500" />
            </div>
            <div>
              <p className="text-xs font-medium text-text-secondary uppercase tracking-wider">Completed (30 days)</p>
              <h3 className="text-2xl font-bold text-white mt-1">12 Services</h3>
            </div>
          </div>
        </Card>
      </div>

      <Card title="Service Records" className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/[0.01] border-b border-border">
                <th className="px-6 py-4 text-[10px] font-bold text-text-secondary uppercase tracking-widest">Service ID</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-secondary uppercase tracking-widest">Vehicle</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-secondary uppercase tracking-widest">Service Type</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-secondary uppercase tracking-widest">Date</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-secondary uppercase tracking-widest">Cost</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-secondary uppercase tracking-widest">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {records.map((record) => (
                <tr key={record.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-5 text-sm font-medium text-white">{record.id}</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <Truck className="w-4 h-4 text-text-secondary" />
                      <span className="text-sm text-text-secondary font-medium">{record.vehicle}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-sm text-text-secondary font-medium">{record.type}</td>
                  <td className="px-6 py-5 text-sm text-text-secondary font-medium">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-text-secondary" />
                      {record.date}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-sm font-bold text-white">${record.cost}</td>
                  <td className="px-6 py-5">
                    <Badge variant={
                      record.status === 'COMPLETED' ? 'success' :
                        record.status === 'OVERDUE' ? 'danger' : 'warning'
                    }>
                      {record.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Schedule Vehicle Service">
        <form onSubmit={handleScheduleService} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Vehicle Plate</label>
            <input type="text" required placeholder="e.g. ABC-1234"
              className="w-full p-2.5 bg-bg border border-border rounded-xl text-sm text-white outline-none focus:border-primary"
              value={vehicleId} onChange={(e) => setVehicleId(e.target.value)}
            />
          </div>
          <Button type="submit" variant="primary" className="w-full mt-4 bg-amber-500 hover:bg-amber-600 shadow-amber-500/20">Schedule Maintenance</Button>
        </form>
      </Modal>
    </div>
  );
};
