import React, { useState, useEffect, useMemo } from 'react';
import { Card, Button } from '../components/UI';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend
} from 'recharts';
import { analyticsApi } from '../services/api';
import { Download, Calendar } from 'lucide-react';

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444'];

export const AnalyticsPage = () => {
  const [stats, setStats] = useState<any>(null);
  const [vehicleFilter, setVehicleFilter] = useState('All');
  const [regionFilter, setRegionFilter] = useState('All');

  useEffect(() => {
    analyticsApi.getStats().then(setStats).catch(console.error);
  }, []);

  // Provide deterministic randomization based on filters to simulate dynamic API data
  const filteredData = useMemo(() => {
    if (!stats) return null;
    let multiplier = 1;
    if (vehicleFilter === 'Heavy Trucks') multiplier *= 1.4;
    if (vehicleFilter === 'Medium Trucks') multiplier *= 1.1;
    if (vehicleFilter === 'Vans') multiplier *= 0.6;

    if (regionFilter === 'North America') multiplier *= 1.2;
    if (regionFilter === 'Europe') multiplier *= 0.8;

    return {
      ...stats,
      revenueVsExpense: stats.revenueVsExpense.map((item: any) => ({
        name: item.name,
        revenue: Math.round(item.revenue * multiplier),
        expense: Math.round(item.expense * multiplier)
      })),
      utilizationData: [
        { name: 'Active', value: Math.round(78 * (multiplier > 1 ? 1.1 : 0.9)) },
        { name: 'Maintenance', value: Math.round(12 * (multiplier > 1 ? 0.8 : 1.2)) },
        { name: 'Idle', value: 10 },
      ],
      efficiencyData: [
        { type: 'Heavy Truck', efficiency: Math.round(32 / multiplier) },
        { type: 'Medium Truck', efficiency: Math.round(24 / multiplier) },
        { type: 'Van', efficiency: Math.round(12 / multiplier) },
        { type: 'Electric', efficiency: 0 },
      ]
    };
  }, [stats, vehicleFilter, regionFilter]);

  if (!filteredData) return <div className="p-8 text-center text-text-secondary">Loading analytics...</div>;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Fleet Analytics</h1>
          <p className="text-text-secondary mt-1">Deep dive into operational efficiency and metrics.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <select
            className="bg-bg border border-border rounded-xl text-sm text-white px-3 py-2 outline-none focus:border-primary"
            value={vehicleFilter}
            onChange={(e) => setVehicleFilter(e.target.value)}
          >
            <option value="All">All Vehicle Types</option>
            <option value="Heavy Trucks">Heavy Trucks</option>
            <option value="Medium Trucks">Medium Trucks</option>
            <option value="Vans">Vans</option>
          </select>
          <select
            className="bg-bg border border-border rounded-xl text-sm text-white px-3 py-2 outline-none focus:border-primary"
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
          >
            <option value="All">All Regions</option>
            <option value="North America">North America</option>
            <option value="Europe">Europe</option>
          </select>
          <Button variant="outline" size="sm" icon={Calendar} onClick={() => alert('Date range bounded to Last 30 Days.')}>Last 30 Days</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card title="Fleet Utilization" subtitle="Current status distribution" className="lg:col-span-1">
          <div className="h-80 w-full mt-6">
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={filteredData.utilizationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {filteredData.utilizationData.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111827',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }}
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Fuel Efficiency" subtitle="Average liters per 100km by vehicle type" className="lg:col-span-2">
          <div className="h-80 w-full mt-6">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={filteredData.efficiencyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="type" axisLine={false} tickLine={false} tick={{ fill: '#D1D5DB', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#D1D5DB', fontSize: 12 }} dx={-10} />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                  contentStyle={{
                    backgroundColor: '#111827',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }}
                />
                <Bar dataKey="efficiency" fill="#3B82F6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card title="Operational Revenue vs Expenses" subtitle="Financial performance trend">
        <div className="h-96 w-full mt-6">
          <ResponsiveContainer width="100%" height={384}>
            <LineChart data={filteredData.revenueVsExpense}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#D1D5DB', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#D1D5DB', fontSize: 12 }} dx={-10} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#111827',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.1)'
                }}
              />
              <Legend verticalAlign="top" align="right" height={36} iconType="circle" />
              <Line type="monotone" dataKey="revenue" stroke="#3B82F6" strokeWidth={4} dot={{ r: 4, fill: '#3B82F6', strokeWidth: 2, stroke: '#111827' }} activeDot={{ r: 6, strokeWidth: 0 }} />
              <Line type="monotone" dataKey="expense" stroke="#F43F5E" strokeWidth={4} dot={{ r: 4, fill: '#F43F5E', strokeWidth: 2, stroke: '#111827' }} activeDot={{ r: 6, strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};
