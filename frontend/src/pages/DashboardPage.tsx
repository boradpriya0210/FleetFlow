import React from 'react';
import { useAuth } from '../context/AuthContext';
import { OwnerDashboard } from './dashboards/OwnerDashboard';
import { ManagerDashboard } from './dashboards/ManagerDashboard';
import { DispatcherDashboard } from './dashboards/DispatcherDashboard';
import { DriverDashboard } from './dashboards/DriverDashboard';
import { CustomerDashboard } from './dashboards/CustomerDashboard';
import { analyticsApi } from '../services/api';

export const DashboardPage = () => {
  const { user } = useAuth();

  // Only the Owner dashboard heavily uses the stats API in the new mockup
  const [stats, setStats] = React.useState<any>(null);
  React.useEffect(() => {
    if (user?.role === 'OWNER') {
      analyticsApi.getStats().then(setStats).catch(console.error);
    }
  }, [user]);

  switch (user?.role) {
    case 'OWNER':
      return <OwnerDashboard stats={stats} />;
    case 'MANAGER':
      return <ManagerDashboard />;
    case 'DISPATCHER':
      return <DispatcherDashboard />;
    case 'DRIVER':
      return <DriverDashboard />;
    case 'CUSTOMER':
      return <CustomerDashboard />;
    default:
      return <div className="p-8 text-center text-text-secondary">Select a role to view dashboard</div>;
  }
};
