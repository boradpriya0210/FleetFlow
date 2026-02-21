import { Vehicle, Driver, Trip } from '../types';

export const mockVehicles: Vehicle[] = [
  { id: 'v1', plateNumber: 'ABC-1234', model: 'Volvo FH16', type: 'TRUCK', status: 'ON_TRIP', capacity: 25000, currentOdometer: 125000 },
  { id: 'v2', plateNumber: 'XYZ-5678', model: 'Mercedes Sprinter', type: 'VAN', status: 'AVAILABLE', capacity: 3500, currentOdometer: 45000 },
  { id: 'v3', plateNumber: 'DEF-9012', model: 'Scania R500', type: 'TRUCK', status: 'IN_SHOP', capacity: 24000, currentOdometer: 210000 },
  { id: 'v4', plateNumber: 'GHI-3456', model: 'Ford Transit', type: 'VAN', status: 'AVAILABLE', capacity: 3000, currentOdometer: 12000 },
  { id: 'v5', plateNumber: 'JKL-7890', model: 'Tesla Semi', type: 'TRUCK', status: 'ON_TRIP', capacity: 36000, currentOdometer: 5000 },
];

export const mockDrivers: Driver[] = [
  { id: 'd1', name: 'John Doe', status: 'ON_TRIP', licenseNumber: 'DL-12345', safetyScore: 98 },
  { id: 'd2', name: 'Jane Smith', status: 'ON_DUTY', licenseNumber: 'DL-67890', safetyScore: 95 },
  { id: 'd3', name: 'Mike Johnson', status: 'OFF_DUTY', licenseNumber: 'DL-11223', safetyScore: 88 },
  { id: 'd4', name: 'Sarah Wilson', status: 'ON_TRIP', licenseNumber: 'DL-44556', safetyScore: 99 },
];

export const mockTrips: Trip[] = [
  { 
    id: 't1', 
    vehicleId: 'v1', 
    driverId: 'd1', 
    customerId: 'c1', 
    status: 'DISPATCHED', 
    cargoWeight: 18000, 
    origin: 'New York, NY', 
    destination: 'Chicago, IL',
    startTime: '2024-03-20T08:00:00Z'
  },
  { 
    id: 't2', 
    vehicleId: 'v5', 
    driverId: 'd4', 
    customerId: 'c2', 
    status: 'DISPATCHED', 
    cargoWeight: 25000, 
    origin: 'Los Angeles, CA', 
    destination: 'San Francisco, CA',
    startTime: '2024-03-20T10:30:00Z'
  },
];

export const mockStats = {
  totalRevenue: 125400,
  fleetUtilization: 78,
  activeTrips: 12,
  maintenanceAlerts: 3,
  monthlyExpenses: [
    { month: 'Jan', value: 12000 },
    { month: 'Feb', value: 15000 },
    { month: 'Mar', value: 11000 },
    { month: 'Apr', value: 18000 },
    { month: 'May', value: 14000 },
    { month: 'Jun', value: 16000 },
  ],
  revenueVsExpense: [
    { name: 'Week 1', revenue: 4000, expense: 2400 },
    { name: 'Week 2', revenue: 3000, expense: 1398 },
    { name: 'Week 3', revenue: 2000, expense: 9800 },
    { name: 'Week 4', revenue: 2780, expense: 3908 },
  ]
};
