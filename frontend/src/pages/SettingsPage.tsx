import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Card, Button } from '../components/UI';
import { User, Mail, Phone, Lock, Bell, Shield, Camera } from 'lucide-react';
import { cn } from '../lib/utils';
import { toast } from 'sonner';

export const SettingsPage = () => {
  const { user, updateProfile } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  
  // Profile State
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  // Password State
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // Notifications State
  const [notifications, setNotifications] = useState(user?.notificationPreferences || {
    email: true,
    sms: false,
    push: true,
  });

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateProfile(profileData);
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    setIsSaving(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Password changed successfully');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      toast.error('Failed to change password');
    } finally {
      setIsSaving(false);
    }
  };

  const handleNotificationChange = async (key: keyof typeof notifications) => {
    const newPrefs = { ...notifications, [key]: !notifications[key] };
    setNotifications(newPrefs);
    try {
      await updateProfile({ notificationPreferences: newPrefs });
      toast.success('Preferences updated');
    } catch (error) {
      toast.error('Failed to update preferences');
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-display font-bold text-white tracking-tight">Account Settings</h1>
        <p className="text-text-secondary mt-1">Manage your profile, security, and notification preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Section */}
        <div className="lg:col-span-2 space-y-6">
          <Card title="Personal Information" subtitle="Update your basic account details.">
            <form onSubmit={handleProfileSubmit} className="space-y-8 mt-4">
              <div className="flex items-center gap-8 mb-4">
                <div className="relative group">
                  <img 
                    src={user?.avatar} 
                    alt={user?.name} 
                    className="w-24 h-24 rounded-2xl border-2 border-white/10 shadow-xl object-cover group-hover:border-primary transition-all duration-300"
                  />
                  <button type="button" className="absolute inset-0 flex items-center justify-center bg-bg/60 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="w-6 h-6 text-white" />
                  </button>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Profile Picture</h4>
                  <p className="text-xs text-text-secondary mt-1">JPG, GIF or PNG. Max size of 2MB.</p>
                  <div className="flex gap-3 mt-4">
                    <Button size="sm" variant="outline">Change</Button>
                    <Button size="sm" variant="ghost" className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10">Remove</Button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-secondary">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                    <input 
                      type="text" 
                      className="w-full pl-10 pr-4 py-2.5 bg-bg border border-border rounded-xl text-white outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      value={profileData.name}
                      onChange={e => setProfileData({...profileData, name: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-secondary">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                    <input 
                      type="email" 
                      className="w-full pl-10 pr-4 py-2.5 bg-bg border border-border rounded-xl text-white outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      value={profileData.email}
                      onChange={e => setProfileData({...profileData, email: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-secondary">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                    <input 
                      type="tel" 
                      className="w-full pl-10 pr-4 py-2.5 bg-bg border border-border rounded-xl text-white outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      value={profileData.phone}
                      onChange={e => setProfileData({...profileData, phone: e.target.value})}
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <Button type="submit" variant="gradient" isLoading={isSaving}>Save Changes</Button>
              </div>
            </form>
          </Card>

          <Card title="Security" subtitle="Manage your password and account security.">
            <form onSubmit={handlePasswordSubmit} className="space-y-6 mt-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-secondary">Current Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                    <input 
                      type="password" 
                      className="w-full pl-10 pr-4 py-2.5 bg-bg border border-border rounded-xl text-white outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      value={passwordData.currentPassword}
                      onChange={e => setPasswordData({...passwordData, currentPassword: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-text-secondary">New Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                      <input 
                        type="password" 
                        className="w-full pl-10 pr-4 py-2.5 bg-bg border border-border rounded-xl text-white outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        value={passwordData.newPassword}
                        onChange={e => setPasswordData({...passwordData, newPassword: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-text-secondary">Confirm New Password</label>
                    <div className="relative">
                      <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                      <input 
                        type="password" 
                        className="w-full pl-10 pr-4 py-2.5 bg-bg border border-border rounded-xl text-white outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        value={passwordData.confirmPassword}
                        onChange={e => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <Button type="submit" variant="outline" isLoading={isSaving}>Update Password</Button>
              </div>
            </form>
          </Card>
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-6">
          <Card title="Notifications" subtitle="Control how you receive alerts.">
            <div className="space-y-6 mt-4">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Mail className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Email</p>
                    <p className="text-[10px] text-text-secondary">Weekly reports</p>
                  </div>
                </div>
                <button 
                  onClick={() => handleNotificationChange('email')}
                  className={cn(
                    "w-10 h-5 rounded-full transition-all duration-300 relative",
                    notifications.email ? "bg-primary" : "bg-white/10"
                  )}
                >
                  <div className={cn(
                    "absolute top-1 w-3 h-3 bg-white rounded-full transition-all duration-300",
                    notifications.email ? "left-6" : "left-1"
                  )} />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-500/10 rounded-lg">
                    <Phone className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">SMS Alerts</p>
                    <p className="text-[10px] text-text-secondary">Critical updates</p>
                  </div>
                </div>
                <button 
                  onClick={() => handleNotificationChange('sms')}
                  className={cn(
                    "w-10 h-5 rounded-full transition-all duration-300 relative",
                    notifications.sms ? "bg-primary" : "bg-white/10"
                  )}
                >
                  <div className={cn(
                    "absolute top-1 w-3 h-3 bg-white rounded-full transition-all duration-300",
                    notifications.sms ? "left-6" : "left-1"
                  )} />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-amber-500/10 rounded-lg">
                    <Bell className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Push</p>
                    <p className="text-[10px] text-text-secondary">Real-time alerts</p>
                  </div>
                </div>
                <button 
                  onClick={() => handleNotificationChange('push')}
                  className={cn(
                    "w-10 h-5 rounded-full transition-all duration-300 relative",
                    notifications.push ? "bg-primary" : "bg-white/10"
                  )}
                >
                  <div className={cn(
                    "absolute top-1 w-3 h-3 bg-white rounded-full transition-all duration-300",
                    notifications.push ? "left-6" : "left-1"
                  )} />
                </button>
              </div>
            </div>
          </Card>

          <Card className="bg-rose-500/5 border-rose-500/20">
            <h4 className="font-bold text-rose-400">Danger Zone</h4>
            <p className="text-xs text-rose-400/60 mt-1">Irreversible actions for your account.</p>
            <div className="mt-4">
              <Button variant="danger" className="w-full">Delete Account</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
