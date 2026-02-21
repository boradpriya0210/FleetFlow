export type UserRole = 'OWNER' | 'MANAGER' | 'DISPATCHER' | 'DRIVER' | 'CUSTOMER';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  notificationPreferences?: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
}

export interface Vehicle {
  id: string;
  plateNumber: string;
  model: string;
  type: 'TRUCK' | 'VAN' | 'CAR';
  status: 'AVAILABLE' | 'IN_SHOP' | 'ON_TRIP';
  capacity: number;
  currentOdometer: number;
}

export interface Driver {
  id: string;
  name: string;
  status: 'ON_DUTY' | 'OFF_DUTY' | 'ON_TRIP';
  licenseNumber: string;
  safetyScore: number;
}

export interface Trip {
  id: string;
  vehicleId: string;
  driverId: string;
  customerId: string;
  status: 'DRAFT' | 'DISPATCHED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  cargoWeight: number;
  origin: string;
  destination: string;
  startTime?: string;
  endTime?: string;
  startOdometer?: number;
  endOdometer?: number;
}

export interface MaintenanceRecord {
  id: string;
  vehicleId: string;
  date: string;
  type: string;
  cost: number;
  description: string;
}
