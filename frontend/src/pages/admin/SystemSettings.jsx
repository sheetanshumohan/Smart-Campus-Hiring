import React, { useState, useEffect, useRef } from 'react';
import AdminSidebar from '../../components/dashboard/AdminSidebar';
import TopBar from '../../components/dashboard/TopBar';
import { 
  Settings, 
  Palette, 
  Mail, 
  Lock, 
  UserPlus, 
  Briefcase, 
  Calendar, 
  Link as LinkIcon, 
  Database, 
  FileText,
  AlertTriangle,
  Save,
  RotateCcw,
  Upload,
  CheckCircle2,
  XCircle,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
  Copy,
  Eye,
  RefreshCw,
  Search,
  Globe,
  Zap
} from 'lucide-react';
import toast from 'react-hot-toast';
import './SystemSettings.css';

const SystemSettings = () => {
  const [activeCategory, setActiveCategory] = useState('platform');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [expandedLog, setExpandedLog] = useState(null);

  // Settings State
  const [settings, setSettings] = useState({
    general: {
      name: 'CampusHire',
      tagline: 'Smart Campus Hiring Platform',
      institution: 'IIT Delhi',
      website: 'https://iitd.ac.in',
      address: 'Hauz Khas, New Delhi, Delhi 110016',
      email: 'placements@iitd.ac.in',
      phone: '+91 11-2659-7135',
      timezone: 'Asia/Kolkata',
      language: 'English',
      yearFormat: 'July–June',
      mode: 'Live',
      maintenanceMsg: "We're currently upgrading the platform. Back soon!"
    },
    branding: {
      primaryColor: '#4f46e5',
      accentColor: '#10b981',
      theme: 'System Default',
      footerText: '© 2026 CampusHire. All rights reserved.',
      applyCustomCss: false,
      customCss: '/* Add your custom CSS here */'
    },
    email: {
      provider: 'SMTP',
      smtp: { host: 'smtp.gmail.com', port: '587', user: 'notifications@campushire.com', encryption: 'TLS' },
      sender: { name: 'CampusHire Notifications', email: 'noreply@campushire.com', replyTo: 'support@campushire.com' },
      toggles: { email: true, sms: false, inApp: true }
    },
    auth: {
      oauth: { google: true, github: false },
      policy: { minLength: 8, upper: true, number: true, special: true, expiry: 'Never' },
      session: { timeout: '8 hrs', remember: '30 days', maxSessions: 3 },
      twoFactor: 'Optional for all'
    },
    registration: {
      student: { self: true, approval: true, domainOnly: true, domains: ['@iitd.ac.in'], otp: true },
      recruiter: { self: true, approval: true, companyOnly: true, postBeforeApp: false },
      minCompletion: 60
    },
    placement: {
      rules: { simultaneous: 10, unlimited: false, withdraw: 'Before interview' },
      offers: { holdMultiple: false, rejectDays: 3, freezePlaced: true, markPlacedBy: 'Both' },
      defaults: { cgpa: 7.0, backlogs: false, batches: ['2025', '2026'] }
    },
    academic: {
      year: '2025–2026',
      dates: { seasonStart: '2025-07-01', seasonEnd: '2026-05-30', pptStart: '2025-08-01', pptEnd: '2025-08-30' },
      blackouts: [{ from: '2025-12-15', to: '2025-12-30', reason: 'Winter Exams' }]
    },
    integrations: {
      api: { status: 'Active', key: 'ch_live_••••••••••••••••••••', rateLimit: 1000 },
      webhooks: { enabled: true, url: 'https://webhook.site/test', secret: 'whsec_••••••••••••' }
    },
    data: {
      limits: { resume: '5MB', photo: '2MB', gallery: '5MB' },
      retention: { rejected: '1 year', assessment: 'Forever', deleted: '30 days' },
      backup: { enabled: true, frequency: 'Daily', retention: '14 backups' }
    }
  });

  const categories = [
    { id: 'platform', label: 'Platform General', icon: <Globe size={18} /> },
    { id: 'branding', label: 'Branding & Theme', icon: <Palette size={18} /> },
    { id: 'email', label: 'Email & Notifications', icon: <Mail size={18} /> },
    { id: 'auth', label: 'Authentication & Security', icon: <Lock size={18} /> },
    { id: 'registration', label: 'Registration & Onboarding', icon: <UserPlus size={18} /> },
    { id: 'placement', label: 'Placement Rules', icon: <Briefcase size={18} /> },
    { id: 'academic', label: 'Academic Calendar', icon: <Calendar size={18} /> },
    { id: 'integrations', label: 'Integrations & APIs', icon: <Zap size={18} /> },
    { id: 'data', label: 'Data & Storage', icon: <Database size={18} /> },
    { id: 'audit', label: 'Audit Logs', icon: <FileText size={18} /> },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const elements = categories.map(c => document.getElementById(c.id));
      const scrollPos = window.scrollY + 150;
      for (let i = elements.length - 1; i >= 0; i--) {
        if (elements[i] && scrollPos >= elements[i].offsetTop) {
          setActiveCategory(categories[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleUpdate = (path, value) => {
    const keys = path.split('.');
    setSettings(prev => {
      const next = { ...prev };
      let current = next;
      for (let i = 0; i < keys.length - 1; i++) current = current[keys[i]];
      current[keys[keys.length - 1]] = value;
      return next;
    });
    setHasUnsavedChanges(true);
  };

  const saveSettings = () => {
    toast.success('System settings saved successfully ✓');
    setHasUnsavedChanges(false);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex-1 ml-64 flex flex-col h-full relative">
        <TopBar userName="Admin Panel" companyName="IIT Delhi" />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="sys-container">
            <header className="sys-header">
              <div>
                <h1>System Settings</h1>
                <p>Configure platform-wide settings and preferences</p>
              </div>
              <div className="flex gap-3">
                <button className="btn-reset">Reset to Defaults</button>
                <button className="btn-save" onClick={saveSettings}>Save All Changes</button>
              </div>
            </header>

            <div className="warning-banner">
              <AlertTriangle size={20} />
              <span>Changes here affect the entire platform for all users. Proceed carefully.</span>
            </div>

            <div className="sys-layout">
              <nav className="sys-nav">
                {categories.map(c => (
                  <div 
                    key={c.id} 
                    className={`sys-nav-item ${activeCategory === c.id ? 'active' : ''}`}
                    onClick={() => document.getElementById(c.id).scrollIntoView()}
                  >
                    {c.icon} {c.label}
                  </div>
                ))}
              </nav>

              <div className="sys-content">
                {/* Platform General */}
                <section id="platform" className="sys-section">
                  <div className="sys-section-header">
                    <h2>🏫 Platform General</h2>
                    <p>Basic information and operational mode</p>
                  </div>
                  <div className="sys-section-body space-y-6">
                    <div className="sys-form-grid">
                      <div className="sys-field">
                        <label className="sys-label">Platform Name</label>
                        <input className="sys-input" value={settings.general.name} onChange={e => handleUpdate('general.name', e.target.value)} />
                      </div>
                      <div className="sys-field">
                        <label className="sys-label">Platform Tagline</label>
                        <input className="sys-input" value={settings.general.tagline} onChange={e => handleUpdate('general.tagline', e.target.value)} />
                      </div>
                      <div className="sys-field full-width">
                        <label className="sys-label">Institution Name</label>
                        <input className="sys-input" value={settings.general.institution} onChange={e => handleUpdate('general.institution', e.target.value)} />
                      </div>
                    </div>

                    <div className="mode-cards">
                      {[
                        { id: 'Live', label: 'Live', color: '#10b981', desc: 'Fully operational' },
                        { id: 'Maintenance', label: 'Maintenance', color: '#f59e0b', desc: 'Admins only access' },
                        { id: 'Read-only', label: 'Read-only', color: '#ef4444', desc: 'No new activity' }
                      ].map(mode => (
                        <div 
                          key={mode.id} 
                          className={`mode-card ${settings.general.mode === mode.id ? 'active' : ''}`}
                          onClick={() => handleUpdate('general.mode', mode.id)}
                        >
                          <div className="mode-status" style={{ background: mode.color }}></div>
                          <div className="text-sm font-bold text-slate-900">{mode.label}</div>
                          <div className="text-[10px] text-slate-500">{mode.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Branding & Theme */}
                <section id="branding" className="sys-section">
                  <div className="sys-section-header">
                    <h2>🎨 Branding & Theme</h2>
                    <p>Customize the visual identity of your platform</p>
                  </div>
                  <div className="sys-section-body">
                    <div className="branding-split">
                      <div className="space-y-6">
                        <div className="sys-form-grid">
                          <div className="sys-field">
                            <label className="sys-label">Primary Color</label>
                            <div className="flex gap-2">
                              <input type="color" className="w-10 h-10 rounded-lg" value={settings.branding.primaryColor} onChange={e => handleUpdate('branding.primaryColor', e.target.value)} />
                              <input className="sys-input flex-1" value={settings.branding.primaryColor} onChange={e => handleUpdate('branding.primaryColor', e.target.value)} />
                            </div>
                          </div>
                          <div className="sys-field">
                            <label className="sys-label">Accent Color</label>
                            <div className="flex gap-2">
                              <input type="color" className="w-10 h-10 rounded-lg" value={settings.branding.accentColor} onChange={e => handleUpdate('branding.accentColor', e.target.value)} />
                              <input className="sys-input flex-1" value={settings.branding.accentColor} onChange={e => handleUpdate('branding.accentColor', e.target.value)} />
                            </div>
                          </div>
                        </div>
                        <div className="sys-field">
                          <label className="sys-label">Platform Logo</label>
                          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                            <div className="w-24 h-12 bg-white rounded border flex items-center justify-center font-black text-indigo-600 text-xs">LOGO</div>
                            <button className="text-xs font-bold text-indigo-600 flex items-center gap-1"><Upload size={14} /> Upload New</button>
                          </div>
                        </div>
                      </div>
                      
                      <div className="live-preview-card">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Live Preview</span>
                        <div className="preview-mockup">
                          <div className="mockup-topbar" style={{ background: settings.branding.primaryColor + '10' }}>
                            <div className="w-4 h-4 rounded-full" style={{ background: settings.branding.primaryColor }}></div>
                          </div>
                          <div className="mockup-content">
                            <div className="w-20 h-2 bg-slate-100 rounded"></div>
                            <div className="w-full h-8 bg-slate-50 rounded"></div>
                            <div className="mockup-button" style={{ background: settings.branding.primaryColor }}>Button</div>
                            <div className="w-16 h-4 rounded-full" style={{ background: settings.branding.accentColor + '20', color: settings.branding.accentColor, fontSize: '8px', padding: '2px 8px', fontWeight: 'bold' }}>Badge</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Email & Notifications */}
                <section id="email" className="sys-section">
                  <div className="sys-section-header">
                    <h2>📧 Email & Notifications</h2>
                    <p>Configure how the platform communicates with users</p>
                  </div>
                  <div className="sys-section-body">
                    <div className="provider-cards">
                      {['SMTP', 'SendGrid', 'Mailgun', 'AWS SES'].map(p => (
                        <div 
                          key={p} 
                          className={`provider-card ${settings.email.provider === p ? 'active' : ''}`}
                          onClick={() => handleUpdate('email.provider', p)}
                        >
                          {p}
                        </div>
                      ))}
                    </div>
                    
                    <div className="sys-form-grid">
                      <div className="sys-field">
                        <label className="sys-label">SMTP Host</label>
                        <input className="sys-input" value={settings.email.smtp.host} />
                      </div>
                      <div className="sys-field">
                        <label className="sys-label">Port</label>
                        <input className="sys-input" value={settings.email.smtp.port} />
                      </div>
                    </div>
                  </div>
                </section>

                {/* Registration & Onboarding */}
                <section id="registration" className="sys-section">
                  <div className="sys-section-header">
                    <h2>📋 Registration & Onboarding</h2>
                    <p>Configure signup rules and welcome experience</p>
                  </div>
                  <div className="sys-section-body space-y-8">
                    <div>
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Student Registration</h3>
                      <div className="sys-form-grid">
                        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                          <span className="text-sm font-semibold text-slate-700">Allow Self-Registration</span>
                          <input type="checkbox" checked={settings.registration.student.self} onChange={e => handleUpdate('registration.student.self', e.target.checked)} />
                        </div>
                        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                          <span className="text-sm font-semibold text-slate-700">Admin Approval Required</span>
                          <input type="checkbox" checked={settings.registration.student.approval} onChange={e => handleUpdate('registration.student.approval', e.target.checked)} />
                        </div>
                        <div className="sys-field full-width">
                          <label className="sys-label">Allowed Domains (comma separated)</label>
                          <input className="sys-input" value={settings.registration.student.domains.join(', ')} onChange={e => handleUpdate('registration.student.domains', e.target.value.split(',').map(s => s.trim()))} placeholder="@college.edu, @university.ac.in" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Onboarding Flow</h3>
                      <div className="sys-form-grid">
                        <div className="sys-field">
                          <label className="sys-label">Min Profile Completion to Apply (%)</label>
                          <input type="number" className="sys-input" value={settings.registration.minCompletion} onChange={e => handleUpdate('registration.minCompletion', e.target.value)} />
                        </div>
                        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl self-end">
                          <span className="text-sm font-semibold text-slate-700">Require Resume Upload</span>
                          <input type="checkbox" defaultChecked />
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Placement Rules */}

                {/* Placement Rules */}
                <section id="placement" className="sys-section">
                  <div className="sys-section-header">
                    <h2>💼 Placement Rules</h2>
                    <p>Core logic for applications and offers</p>
                  </div>
                  <div className="sys-section-body space-y-6">
                    <div className="grid grid-cols-3 gap-6">
                      <div className="p-4 border rounded-xl text-center">
                        <p className="text-xs font-bold text-slate-400 uppercase mb-1">Max Active Apps</p>
                        <input type="number" className="text-xl font-black text-slate-900 w-16 text-center bg-transparent" value={settings.placement.rules.simultaneous} onChange={e => handleUpdate('placement.rules.simultaneous', e.target.value)} />
                      </div>
                      <div className="p-4 border rounded-xl text-center">
                        <p className="text-xs font-bold text-slate-400 uppercase mb-1">Min CGPA</p>
                        <input type="number" step="0.1" className="text-xl font-black text-slate-900 w-16 text-center bg-transparent" value={settings.placement.defaults.cgpa} onChange={e => handleUpdate('placement.defaults.cgpa', e.target.value)} />
                      </div>
                      <div className="p-4 border rounded-xl text-center">
                        <p className="text-xs font-bold text-slate-400 uppercase mb-1">Offer Reject Days</p>
                        <input type="number" className="text-xl font-black text-slate-900 w-16 text-center bg-transparent" value={settings.placement.offers.rejectDays} onChange={e => handleUpdate('placement.offers.rejectDays', e.target.value)} />
                      </div>
                    </div>
                    <div className="sys-form-grid">
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                        <span className="text-sm font-semibold text-slate-700">Allow Multiple Active Offers</span>
                        <input type="checkbox" checked={settings.placement.offers.holdMultiple} onChange={e => handleUpdate('placement.offers.holdMultiple', e.target.checked)} />
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                        <span className="text-sm font-semibold text-slate-700">Freeze Placed Students</span>
                        <input type="checkbox" checked={settings.placement.offers.freezePlaced} onChange={e => handleUpdate('placement.offers.freezePlaced', e.target.checked)} />
                      </div>
                    </div>
                  </div>
                </section>

                {/* Academic Calendar */}
                <section id="academic" className="sys-section">
                  <div className="sys-section-header">
                    <h2>🗓️ Academic Calendar</h2>
                    <p>Placement season dates and blackout periods</p>
                  </div>
                  <div className="sys-section-body space-y-6">
                    <div className="sys-form-grid">
                      <div className="sys-field">
                        <label className="sys-label">Season Start Date</label>
                        <input type="date" className="sys-input" value={settings.academic.dates.seasonStart} onChange={e => handleUpdate('academic.dates.seasonStart', e.target.value)} />
                      </div>
                      <div className="sys-field">
                        <label className="sys-label">Season End Date</label>
                        <input type="date" className="sys-input" value={settings.academic.dates.seasonEnd} onChange={e => handleUpdate('academic.dates.seasonEnd', e.target.value)} />
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Blackout Periods</h3>
                        <button className="text-xs font-bold text-indigo-600 flex items-center gap-1"><Plus size={14} /> Add Period</button>
                      </div>
                      <div className="space-y-3">
                        {settings.academic.blackouts.map((period, i) => (
                          <div key={i} className="flex gap-4 items-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                            <div className="flex-1 grid grid-cols-3 gap-4">
                              <input type="date" className="sys-input text-xs" value={period.from} readOnly />
                              <input type="date" className="sys-input text-xs" value={period.to} readOnly />
                              <input type="text" className="sys-input text-xs" value={period.reason} readOnly />
                            </div>
                            <button className="text-rose-500 p-2"><Trash2 size={16} /></button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                {/* Integrations */}

                {/* Integrations */}
                <section id="integrations" className="sys-section">
                  <div className="sys-section-header">
                    <h2>🔗 Integrations & APIs</h2>
                    <p>Connect with external services and manage API keys</p>
                  </div>
                  <div className="sys-section-body space-y-6">
                    <div className="p-6 bg-slate-900 rounded-2xl text-white">
                      <div className="flex justify-between items-center mb-6">
                        <div>
                          <h3 className="font-bold flex items-center gap-2">Platform API <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-[10px] rounded">ACTIVE</span></h3>
                          <p className="text-xs text-slate-400 mt-1">api.campushire.com/v1</p>
                        </div>
                        <button className="px-3 py-1 bg-white/10 rounded-lg text-xs font-bold hover:bg-white/20">Regenerate Key</button>
                      </div>
                      <div className="bg-black/20 p-3 rounded-lg flex justify-between items-center font-mono text-xs">
                        <span>{settings.integrations.api.key}</span>
                        <Copy size={14} className="cursor-pointer hover:text-white/80" />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { name: 'Google Workspace', status: 'Connected', icon: <Globe size={16} /> },
                        { name: 'AWS S3 Storage', status: 'Not Connected', icon: <Database size={16} /> },
                        { name: 'Zoom Interviews', status: 'Not Connected', icon: <LinkIcon size={16} /> },
                        { name: 'Razorpay', status: 'Not Connected', icon: <Zap size={16} /> }
                      ].map(item => (
                        <div key={item.name} className="p-4 border rounded-xl flex justify-between items-center">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-50 rounded-lg text-slate-500">{item.icon}</div>
                            <div>
                              <p className="text-sm font-bold text-slate-700">{item.name}</p>
                              <span className={`text-[10px] font-bold ${item.status === 'Connected' ? 'text-emerald-600' : 'text-slate-400'}`}>{item.status}</span>
                            </div>
                          </div>
                          <button className="text-xs font-bold text-indigo-600 hover:underline">{item.status === 'Connected' ? 'Manage' : 'Connect'}</button>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Data & Storage */}
                <section id="data" className="sys-section">
                  <div className="sys-section-header">
                    <h2>🗄️ Data & Storage</h2>
                    <p>Manage file storage and backup policies</p>
                  </div>
                  <div className="sys-section-body space-y-8">
                    <div className="grid grid-cols-4 gap-4">
                      {[
                        { label: 'Total Used', value: '24.6 GB' },
                        { label: 'Resumes', value: '1,243' },
                        { label: 'Media', value: '642' },
                        { label: 'Others', value: '6,547' }
                      ].map(stat => (
                        <div key={stat.label} className="p-4 bg-slate-50 rounded-xl text-center">
                          <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">{stat.label}</p>
                          <p className="text-lg font-black text-slate-900">{stat.value}</p>
                        </div>
                      ))}
                    </div>

                    <div className="sys-form-grid">
                      <div className="sys-field">
                        <label className="sys-label">Storage Provider</label>
                        <select className="sys-select" value="AWS S3" readOnly>
                          <option>Local Server</option>
                          <option>AWS S3</option>
                          <option>Google Cloud Storage</option>
                        </select>
                      </div>
                      <div className="sys-field">
                        <label className="sys-label">Backup Frequency</label>
                        <select className="sys-select" value={settings.data.backup.frequency} onChange={e => handleUpdate('data.backup.frequency', e.target.value)}>
                          <option>Daily</option>
                          <option>Weekly</option>
                          <option>Monthly</option>
                        </select>
                      </div>
                    </div>

                    <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 size={20} className="text-emerald-600" />
                        <div>
                          <p className="text-sm font-bold text-emerald-900">Automatic Backups Active</p>
                          <p className="text-xs text-emerald-700/70">Last backup: May 14, 2026 at 2:00 AM</p>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold hover:bg-emerald-700 transition-colors">Run Manual Backup</button>
                    </div>
                  </div>
                </section>

                {/* Audit Logs */}
                <section id="audit" className="sys-section">
                  <div className="sys-section-header">
                    <div className="flex justify-between items-center">
                      <div>
                        <h2>🧾 Audit Logs</h2>
                        <p>Full record of all administrative actions</p>
                      </div>
                      <button className="btn-reset text-xs py-1 px-3">Export CSV</button>
                    </div>
                  </div>
                  <div className="sys-section-body p-0">
                    <table className="audit-table">
                      <thead>
                        <tr>
                          <th>Admin</th>
                          <th>Action</th>
                          <th>Timestamp</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { id: 1, name: 'Arjun Verma', action: 'Changed Password Policy', time: '10 mins ago', payload: '{"min_length": 8, "require_upper": true}' },
                          { id: 2, name: 'TPO Admin', action: 'Approved Google Job', time: '1 hour ago', payload: '{"job_id": "JOB_GGL_001", "action": "approve"}' },
                          { id: 3, name: 'Super Admin', action: 'Enabled Maintenance', time: '2 hours ago', payload: '{"mode": "maintenance", "msg": "Updating..."}' }
                        ].map(log => (
                          <React.Fragment key={log.id}>
                            <tr onClick={() => setExpandedLog(expandedLog === log.id ? null : log.id)} className="cursor-pointer hover:bg-slate-50 transition-all">
                              <td>
                                <div className="flex items-center gap-2">
                                  <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-bold">{log.name.charAt(0)}</div>
                                  <span className="font-bold text-slate-700">{log.name}</span>
                                </div>
                              </td>
                              <td className="font-semibold text-slate-600">{log.action}</td>
                              <td className="text-slate-400">{log.time}</td>
                            </tr>
                            {expandedLog === log.id && (
                              <tr>
                                <td colSpan="3" className="p-0">
                                  <div className="payload-expand">
                                    <pre>{JSON.stringify(JSON.parse(log.payload), null, 2)}</pre>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Footer */}
        <footer className="sys-footer">
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold text-slate-400">Last saved: May 14, 2026 at 3:22 PM</span>
            {hasUnsavedChanges && (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">Unsaved Changes</span>
              </div>
            )}
          </div>
          <div className="flex gap-4">
            <button className="btn-reset">Reset to Defaults</button>
            <button className="btn-save" onClick={saveSettings}>Save All Changes</button>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default SystemSettings;
