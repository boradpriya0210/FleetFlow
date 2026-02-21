import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button, Card } from '../components/UI';
import { Truck, Mail, Lock } from 'lucide-react';
import { UserRole } from '../types';
import { cn } from '../utils/utils';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('OWNER');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(email, role);
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const roles: { value: UserRole; label: string }[] = [
    { value: 'OWNER', label: 'Owner' },
    { value: 'MANAGER', label: 'Manager' },
    { value: 'DISPATCHER', label: 'Dispatcher' },
    { value: 'DRIVER', label: 'Driver' },
    { value: 'CUSTOMER', label: 'Customer' },
  ];

  return (
    <div className="min-h-screen bg-bg relative flex items-center justify-center p-4 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[120px]" />

      <div className="w-full max-w-md relative z-10">
        <div className="flex flex-col items-center mb-10">
          <div className="w-20 h-20 bg-linear-to-br from-primary to-accent rounded-2xl flex items-center justify-center mb-6 shadow-2xl shadow-primary/20 soft-glow">
            <Truck className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-display font-bold text-white tracking-tight">FleetFlow</h1>
          <p className="text-text-secondary mt-2 text-sm font-medium">Intelligent Logistics Management</p>
        </div>

        <div className="glass-card p-8 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <label className="text-xs font-semibold text-text-secondary uppercase tracking-widest ml-1">Authorization Level</label>
              <div className="flex flex-wrap gap-2">
                {roles.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setRole(r.value)}
                    className={cn(
                      "px-4 py-2 text-xs font-medium rounded-full border transition-all duration-300",
                      role === r.value 
                        ? 'bg-primary border-primary text-white shadow-lg shadow-primary/25' 
                        : 'bg-white/5 border-white/5 text-text-secondary hover:border-white/20 hover:text-white'
                    )}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-semibold text-text-secondary uppercase tracking-widest ml-1">User Identification</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within:text-primary transition-colors" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all placeholder:text-text-muted"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-semibold text-text-secondary uppercase tracking-widest ml-1">Security Credential</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within:text-primary transition-colors" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all placeholder:text-text-muted"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <Button variant="gradient" type="submit" className="w-full py-4 text-base font-semibold mt-4" isLoading={isLoading}>
              Initialize Session
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <a href="#" className="text-xs font-medium text-text-secondary hover:text-primary transition-colors">
              Forgot your security credentials?
            </a>
          </div>
        </div>

        <p className="mt-10 text-center text-xs font-medium text-text-secondary/40 tracking-widest">
          FLEETFLOW OS v4.1.14 // SECURE ENCRYPTED CHANNEL
        </p>
      </div>
    </div>
  );
};
