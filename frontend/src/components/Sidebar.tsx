import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Truck,
  Users,
  Route,
  Wrench,
  BarChart3,
  Settings,
  LogOut,
  ClipboardList,
  AlertTriangle,
  MapPin,
  History,
  PlusCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { cn } from '../utils/utils';
import { UserRole } from '../types';

interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  // Global
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['OWNER', 'MANAGER', 'DISPATCHER', 'DRIVER', 'CUSTOMER'] },

  // Owner & Manager Core
  { label: 'Vehicles', path: '/vehicles', icon: Truck, roles: ['OWNER', 'MANAGER'] },
  { label: 'Drivers', path: '/drivers', icon: Users, roles: ['OWNER', 'MANAGER'] },
  { label: 'Trips', path: '/trips', icon: Route, roles: ['OWNER'] },
  { label: 'Maintenance', path: '/maintenance', icon: Wrench, roles: ['OWNER', 'MANAGER'] },
  { label: 'Analytics', path: '/analytics', icon: BarChart3, roles: ['OWNER'] },

  // Unique Role Tabs
  { label: 'My Trips', path: '/my-trips', icon: History, roles: ['DRIVER'] },
  { label: 'Book Vehicle', path: '/book', icon: PlusCircle, roles: ['CUSTOMER'] },
  { label: 'Booking History', path: '/booking-history', icon: History, roles: ['CUSTOMER'] },
];

export const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const filteredNavItems = navItems.filter(item => user && item.roles.includes(user.role));

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex flex-col h-screen w-64 sidebar-gradient text-text-primary border-r border-border">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-10 h-10 bg-linear-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Truck className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-display font-bold tracking-tight text-white">FleetFlow</span>
        </div>

        <nav className="space-y-1.5">
          {filteredNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300 group relative",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-text-secondary hover:text-white hover:bg-white/5"
                )}
              >
                {isActive && (
                  <div className="absolute left-0 w-1 h-5 bg-primary rounded-r-full" />
                )}
                <Icon className={cn(
                  "w-5 h-5 transition-colors",
                  isActive ? "text-primary" : "text-text-secondary group-hover:text-white"
                )} />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-border">
        <div className="flex items-center gap-3 mb-6 px-2">
          <div className="relative">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-10 h-10 rounded-xl border border-white/10"
            />
            <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-bg rounded-full" />
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-semibold text-white truncate">{user?.name}</span>
            <span className="text-xs text-text-secondary truncate">{user?.role}</span>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-2.5 w-full rounded-xl text-text-secondary hover:text-white hover:bg-white/5 transition-all group"
        >
          <LogOut className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          <span className="text-sm font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  );
};
