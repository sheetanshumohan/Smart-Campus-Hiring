import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  User, 
  Lock, 
  Bell, 
  Palette, 
  Link as LinkIcon, 
  Trash2, 
  Camera, 
  ShieldCheck, 
  Smartphone, 
  Globe, 
  Check,
  AlertTriangle,
  Download,
  Terminal,
  Mail,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import RecruiterSidebar from '../components/dashboard/RecruiterSidebar';
import Sidebar from '../components/dashboard/Sidebar';
import TopBar from '../components/dashboard/TopBar';
import './Settings.css';

const SettingsPage = () => {
  const location = useLocation();
  const isRecruiter = location.pathname.startsWith('/recruiter');
  const [activeTab, setActiveTab] = useState('Account');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState('');

  const [notifications, setNotifications] = useState({
    jobRecs: { email: true, app: true },
    appStatus: { email: true, app: true },
    interviewReminders: { email: true, app: true, sms: false },
    assessmentDeadlines: { email: true, app: true },
    aiInsights: { app: true }
  });

  const [appearance, setAppearance] = useState({
    theme: 'system',
    accentColor: '#6366f1',
    fontSize: 'normal'
  });

  const navItems = [
    { id: 'Account', icon: <User size={18} />, label: 'Account' },
    { id: 'Security', icon: <Lock size={18} />, label: 'Password & Security' },
    { id: 'Notifications', icon: <Bell size={18} />, label: 'Notifications' },
    { id: 'Appearance', icon: <Palette size={18} />, label: 'Appearance' },
    { id: 'Connections', icon: <LinkIcon size={18} />, label: 'Connected Accounts' },
    { id: 'Danger', icon: <Trash2 size={18} />, label: 'Danger Zone', color: 'text-rose-500' }
  ];

  const handleToggle = (category, type) => {
    setNotifications(prev => ({
      ...prev,
      [category]: { ...prev[category], [type]: !prev[category][type] }
    }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'Account':
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="settings-panel">
            <h2 className="settings-title">Account Settings</h2>
            <p className="settings-subtitle">Update your personal information and profile picture.</p>
            
            <div className="avatar-upload-group">
              <img 
                src={isRecruiter ? "https://ui-avatars.com/api/?name=Sarah+Chen&background=10b981&color=fff" : "https://ui-avatars.com/api/?name=Sheetanshu+Mohan&background=6366F1&color=fff"} 
                className="avatar-preview-lg" 
                alt="Avatar" 
              />
              <div className="avatar-actions">
                <button className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg flex items-center gap-2">
                  <Camera size={14} /> Change Photo
                </button>
                <button className="text-xs font-bold text-rose-500 hover:underline">Remove Photo</button>
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-input" defaultValue={isRecruiter ? "Sarah Chen" : "Sheetanshu Mohan"} />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="relative">
                  <input type="email" className="form-input w-full pr-10" defaultValue={isRecruiter ? "sarah.c@google.com" : "sheetanshu.m@iitd.ac.in"} />
                  <Check size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input type="text" className="form-input" defaultValue="+91 98765 43210" />
              </div>
              <div className="form-group">
                <label className="form-label">Current Role</label>
                <input type="text" className="form-input bg-slate-50" readOnly value={isRecruiter ? "Senior HR Specialist" : "Student / Candidate"} />
              </div>
            </div>

            <button className="mt-10 btn-primary" onClick={() => toast.success('Profile updated!')}>Save Changes</button>
          </motion.div>
        );

      case 'Security':
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="settings-panel">
            <h2 className="settings-title">Password & Security</h2>
            <p className="settings-subtitle">Manage your password and protect your account.</p>

            <div className="settings-section">
              <h3 className="settings-section-title">Change Password</h3>
              <div className="space-y-4 max-w-md">
                <div className="form-group">
                  <label className="form-label">Current Password</label>
                  <input type="password" placeholder="••••••••" className="form-input" />
                </div>
                <div className="form-group">
                  <label className="form-label">New Password</label>
                  <input type="password" placeholder="••••••••" className="form-input" />
                  <div className="flex gap-1 mt-1">
                    {[1, 2, 3, 4].map(i => <div key={i} className="h-1 flex-1 bg-emerald-500 rounded-full" />)}
                  </div>
                  <span className="text-[10px] font-bold text-emerald-500">Strong Password</span>
                </div>
                <div className="form-group">
                  <label className="form-label">Confirm New Password</label>
                  <input type="password" placeholder="••••••••" className="form-input" />
                </div>
                <button className="btn-primary w-fit mt-2">Update Password</button>
              </div>
            </div>

            <div className="settings-section">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="settings-section-title mb-1">Two-Factor Authentication</h3>
                  <p className="text-sm text-slate-500">Add an extra layer of security to your account.</p>
                </div>
                <div className="switch" onClick={() => toast('Scanning QR code...')}><div className="switch-handle" /></div>
              </div>
            </div>

            <div className="settings-section">
              <h3 className="settings-section-title">Active Sessions</h3>
              <div className="space-y-3">
                {[
                  { device: 'Windows PC • Chrome', location: 'New Delhi, India', status: 'Active Now', current: true },
                  { device: 'iPhone 15 Pro • Safari', location: 'Mumbai, India', status: 'Active 2h ago', current: false }
                ].map((s, i) => (
                  <div key={i} className="session-item">
                    <div className="session-icon">{s.device.includes('PC') ? <Globe size={20} /> : <Smartphone size={20} />}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-slate-900">{s.device}</h4>
                        {s.current && <span className="px-2 py-0.5 bg-emerald-100 text-emerald-600 text-[10px] font-black rounded-md uppercase">Current</span>}
                      </div>
                      <p className="text-xs text-slate-500">{s.location} • {s.status}</p>
                    </div>
                    {!s.current && <button className="text-xs font-black text-rose-500 hover:bg-rose-50 px-3 py-1.5 rounded-lg transition-all">Logout</button>}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );

      case 'Notifications':
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="settings-panel">
            <h2 className="settings-title">Notification Preferences</h2>
            <p className="settings-subtitle">Control how and when we contact you.</p>

            <div className="space-y-8">
              {[
                { id: 'jobRecs', title: 'New Job Recommendations', channels: ['email', 'app'] },
                { id: 'appStatus', title: 'Application Status Updates', channels: ['email', 'app'] },
                { id: 'interviewReminders', title: 'Interview Reminders', channels: ['email', 'app', 'sms'] },
                { id: 'assessmentDeadlines', title: 'Assessment Deadlines', channels: ['email', 'app'] },
                { id: 'aiInsights', title: 'AI Insights Ready', channels: ['app'] }
              ].map(pref => (
                <div key={pref.id} className="pb-6 border-b border-slate-100 last:border-none">
                  <h3 className="text-sm font-black text-slate-900 mb-4">{pref.title}</h3>
                  <div className="grid grid-cols-3 gap-8">
                    {['email', 'app', 'sms'].map(channel => (
                      pref.channels.includes(channel) ? (
                        <div key={channel} className="flex items-center justify-between gap-4">
                          <span className="text-xs font-bold text-slate-500 capitalize">{channel === 'app' ? 'In-App' : channel}</span>
                          <div 
                            className={`switch ${notifications[pref.id][channel] ? 'active' : ''}`}
                            onClick={() => handleToggle(pref.id, channel)}
                          >
                            <div className="switch-handle" />
                          </div>
                        </div>
                      ) : <div key={channel} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-10 btn-primary" onClick={() => toast.success('Preferences saved!')}>Save Preferences</button>
          </motion.div>
        );

      case 'Appearance':
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="settings-panel">
            <h2 className="settings-title">Appearance</h2>
            <p className="settings-subtitle">Customize the look and feel of your dashboard.</p>

            <div className="settings-section">
              <h3 className="settings-section-title">Interface Theme</h3>
              <div className="theme-grid">
                {[
                  { id: 'light', label: 'Light Mode', class: '' },
                  { id: 'dark', label: 'Dark Mode', class: 'dark' },
                  { id: 'system', label: 'System Default', class: 'system' }
                ].map(t => (
                  <div 
                    key={t.id} 
                    className={`theme-card ${appearance.theme === t.id ? 'active' : ''}`}
                    onClick={() => setAppearance(prev => ({ ...prev, theme: t.id }))}
                  >
                    <div className={`theme-preview ${t.class}`} />
                    <p className="theme-name">{t.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="settings-section">
              <h3 className="settings-section-title">Accent Color</h3>
              <div className="flex gap-4">
                {['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#8b5cf6'].map(color => (
                  <div 
                    key={color}
                    className={`w-10 h-10 rounded-full cursor-pointer border-4 transition-all ${appearance.accentColor === color ? 'border-white ring-2 ring-slate-900 scale-110' : 'border-transparent'}`}
                    style={{ background: color }}
                    onClick={() => setAppearance(prev => ({ ...prev, accentColor: color }))}
                  />
                ))}
              </div>
            </div>

            <div className="settings-section">
              <h3 className="settings-section-title">Dashboard Font Size</h3>
              <div className="flex bg-slate-100 p-1 rounded-xl w-fit">
                {['Normal', 'Large'].map(size => (
                  <button 
                    key={size}
                    className={`px-6 py-2 rounded-lg text-xs font-black transition-all ${appearance.fontSize === size.toLowerCase() ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`}
                    onClick={() => setAppearance(prev => ({ ...prev, fontSize: size.toLowerCase() }))}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        );

      case 'Connections':
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="settings-panel">
            <h2 className="settings-title">Connected Accounts</h2>
            <p className="settings-subtitle">Link your third-party accounts for a faster login and profile sync.</p>

            <div className="space-y-4">
              {[
                { id: 'google', name: 'Google', icon: <Mail className="text-rose-500" />, connected: true, desc: 'Used for login and calendar sync.' },
                { id: 'github', name: 'GitHub', icon: <Terminal className="text-slate-900" />, connected: false, desc: 'Connect to import your coding projects and skills.' },
                { id: 'linkedin', name: 'LinkedIn', icon: <LinkIcon className="text-blue-600" />, connected: false, desc: 'Sync your professional work experience.' }
              ].map(acc => (
                <div key={acc.id} className="flex items-center gap-5 p-6 border border-slate-100 rounded-[2rem] hover:border-slate-200 transition-all">
                  <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center">{acc.icon}</div>
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-900">{acc.name}</h4>
                    <p className="text-xs text-slate-500">{acc.desc}</p>
                  </div>
                  <button className={`px-6 py-2 rounded-xl text-xs font-black transition-all ${acc.connected ? 'bg-slate-100 text-slate-600' : 'bg-indigo-600 text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700'}`}>
                    {acc.connected ? 'Disconnect' : 'Connect'}
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        );

      case 'Danger':
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="danger-zone">
            <h2 className="settings-title danger-title">Danger Zone</h2>
            <p className="settings-subtitle">Irreversible actions for your account. Please proceed with caution.</p>

            <div className="space-y-6">
              <div className="flex items-center justify-between p-6 bg-white rounded-2xl border border-rose-100">
                <div>
                  <h4 className="font-black text-slate-900 mb-1">Download My Data</h4>
                  <p className="text-xs text-slate-500">Get a copy of all your applications, test results, and profile data.</p>
                </div>
                <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white text-xs font-black rounded-xl hover:bg-slate-800 transition-all">
                  <Download size={14} /> Request Archive
                </button>
              </div>

              <div className="flex items-center justify-between p-6 bg-rose-50 rounded-2xl border border-rose-100">
                <div>
                  <h4 className="font-black text-rose-600 mb-1">Delete Account</h4>
                  <p className="text-xs text-rose-500">Once you delete your account, there is no going back. All data will be lost.</p>
                </div>
                <button 
                  onClick={() => setShowDeleteModal(true)}
                  className="px-6 py-3 bg-rose-500 text-white text-xs font-black rounded-xl hover:bg-rose-600 transition-all shadow-lg shadow-rose-100"
                >
                  Delete My Account
                </button>
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 overflow-hidden">
      {isRecruiter ? <RecruiterSidebar /> : <Sidebar />}
      
      <main className="flex-1 ml-64 flex flex-col h-full relative">
        <TopBar userName={isRecruiter ? "Sarah" : "Sheetanshu"} companyName={isRecruiter ? "Google" : ""} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="settings-container">
            <div className="settings-layout">
              
              <div className="settings-nav">
                {navItems.map(item => (
                  <div 
                    key={item.id} 
                    className={`settings-nav-item ${activeTab === item.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(item.id)}
                  >
                    <span className={item.color || ''}>{item.icon}</span>
                    {item.label}
                  </div>
                ))}
              </div>

              <div className="settings-content">
                {renderContent()}
              </div>

            </div>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        <AnimatePresence>
          {showDeleteModal && (
            <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowDeleteModal(false)} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }} 
                animate={{ scale: 1, opacity: 1 }} 
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-white rounded-[40px] p-10 w-full max-w-md relative z-10 shadow-2xl"
              >
                <div className="w-14 h-14 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mb-6">
                  <AlertTriangle size={28} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">Are you absolutely sure?</h3>
                <p className="text-sm text-slate-500 mb-8 leading-relaxed">
                  This action cannot be undone. This will permanently delete your account and remove your data from our servers.
                </p>
                <div className="space-y-4 mb-8">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Type <span className="text-rose-500">DELETE</span> to confirm</label>
                  <input 
                    type="text" 
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-rose-500 font-black text-center tracking-widest"
                    value={deleteConfirm}
                    onChange={e => setDeleteConfirm(e.target.value)}
                    placeholder="DELETE"
                  />
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setShowDeleteModal(false)} className="flex-1 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl">Cancel</button>
                  <button 
                    disabled={deleteConfirm !== 'DELETE'}
                    className="flex-1 py-4 bg-rose-500 text-white font-bold rounded-2xl shadow-xl shadow-rose-100 disabled:opacity-50"
                  >
                    Delete Account
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
};

export default SettingsPage;
