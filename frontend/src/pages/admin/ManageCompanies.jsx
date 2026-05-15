import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Plus, 
  Building2, 
  MoreVertical, 
  Eye, 
  Edit3, 
  Trash2, 
  X,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  Users,
  ExternalLink,
  ChevronRight,
  Mail,
  ShieldOff,
  LayoutGrid,
  List
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import AdminSidebar from '../../components/dashboard/AdminSidebar';
import TopBar from '../../components/dashboard/TopBar';
import './ManageCompanies.css';

const ManageCompanies = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCompany, setSelectedCompany] = useState(null);
  
  const [companies, setCompanies] = useState([
    { id: 1, name: 'Google', industry: 'Tech', size: '10,000+', contact: 'Larry Page', email: 'larry@google.com', jobs: 45, hires: 120, status: 'Active', logo: 'https://ui-avatars.com/api/?name=Google&background=4285F4&color=fff' },
    { id: 2, name: 'Amazon', industry: 'E-commerce', size: '10,000+', contact: 'Jeff Bezos', email: 'jeff@amazon.com', jobs: 32, hires: 85, status: 'Active', logo: 'https://ui-avatars.com/api/?name=Amazon&background=FF9900&color=fff' },
    { id: 3, name: 'TCS', industry: 'IT Services', size: '10,000+', contact: 'Ratan Tata', email: 'ratan@tcs.com', jobs: 84, hires: 450, status: 'Active', logo: 'https://ui-avatars.com/api/?name=TCS&background=1B3C87&color=fff' },
    { id: 4, name: 'Netflix', industry: 'Streaming', size: '5,000+', contact: 'Reed H.', email: 'reed@netflix.com', jobs: 12, hires: 15, status: 'Blocked', logo: 'https://ui-avatars.com/api/?name=Netflix&background=E50914&color=fff' },
  ]);

  const [pending, setPending] = useState([
    { id: 101, name: 'OpenAI', industry: 'AI', contact: 'Sam Altman', email: 'sam@openai.com', date: 'May 12, 2026' },
    { id: 102, name: 'SpaceX', industry: 'Aerospace', contact: 'Elon Musk', email: 'elon@spacex.com', date: 'May 14, 2026' },
  ]);

  const handleApprove = (id) => {
    const comp = pending.find(p => p.id === id);
    setCompanies([...companies, { ...comp, size: 'Unknown', jobs: 0, hires: 0, status: 'Active', logo: `https://ui-avatars.com/api/?name=${comp.name}&background=6366f1&color=fff` }]);
    setPending(pending.filter(p => p.id !== id));
    toast.success(`${comp.name} approved successfully!`);
  };

  const handleBlock = (id) => {
    setCompanies(prev => prev.map(c => c.id === id ? { ...c, status: c.status === 'Active' ? 'Blocked' : 'Active' } : c));
    toast.success('Company status updated');
    if (selectedCompany && selectedCompany.id === id) {
      setSelectedCompany({ ...selectedCompany, status: selectedCompany.status === 'Active' ? 'Blocked' : 'Active' });
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex-1 ml-64 flex flex-col h-full relative">
        <TopBar userName="Admin Panel" />

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="mc-container">
            
            {/* Header */}
            <div className="flex justify-between items-end mb-10">
              <div>
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">Recruiter Management</h1>
                <p className="text-slate-500 font-bold mt-1">Total {companies.length} companies registered with the institution.</p>
              </div>
              <div className="flex gap-4">
                <button className="px-6 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-black text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-2 shadow-sm">
                  <Download size={18} className="text-slate-400" /> Import CSV
                </button>
                <button className="px-6 py-3 bg-indigo-600 text-white rounded-2xl text-sm font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center gap-2">
                  <Plus size={18} /> Add Company
                </button>
              </div>
            </div>

            {/* Tabs & View Mode */}
            <div className="flex justify-between items-center mb-8">
              <div className="mc-tabs">
                <div 
                  className={`mc-tab ${activeTab === 'all' ? 'active' : ''}`}
                  onClick={() => setActiveTab('all')}
                >
                  All Companies
                </div>
                <div 
                  className={`mc-tab ${activeTab === 'pending' ? 'active' : ''}`}
                  onClick={() => setActiveTab('pending')}
                >
                  Pending Approvals ({pending.length})
                </div>
              </div>
              
              {activeTab === 'all' && (
                <div className="flex bg-white border border-slate-200 p-1 rounded-xl">
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400'}`}
                  >
                    <LayoutGrid size={18} />
                  </button>
                  <button 
                    onClick={() => setViewMode('table')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'table' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400'}`}
                  >
                    <List size={18} />
                  </button>
                </div>
              )}
            </div>

            {/* Filter Bar */}
            <div className="flex gap-4 mb-8">
              <div className="flex-1 relative">
                <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:border-indigo-500 font-bold text-sm shadow-sm"
                  placeholder="Search by company name, contact, or email..."
                />
              </div>
              <select className="px-5 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-sm shadow-sm focus:outline-none focus:border-indigo-500">
                <option>All Industries</option>
                <option>Tech</option>
                <option>Finance</option>
                <option>Core</option>
              </select>
              <select className="px-5 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-sm shadow-sm focus:outline-none focus:border-indigo-500">
                <option>Status: All</option>
                <option>Active</option>
                <option>Blocked</option>
              </select>
            </div>

            {/* Content Area */}
            <AnimatePresence mode="wait">
              {activeTab === 'all' ? (
                viewMode === 'grid' ? (
                  <motion.div 
                    key="grid"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="mc-grid"
                  >
                    {companies.map((co, i) => (
                      <motion.div 
                        key={co.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.05 }}
                        className="mc-card"
                      >
                        <div className="mc-card-header">
                          <div className="flex items-center gap-4">
                            <img src={co.logo} className="mc-logo" alt="" />
                            <div>
                              <h3 className="text-xl font-black text-slate-900 leading-tight">{co.name}</h3>
                              <p className="text-xs font-bold text-slate-400">{co.industry} • {co.size}</p>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${co.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                            {co.status}
                          </span>
                        </div>

                        <div className="flex flex-col gap-1 mb-4">
                          <p className="text-xs font-black text-slate-900">{co.contact}</p>
                          <p className="text-[11px] font-bold text-slate-400">{co.email}</p>
                        </div>

                        <div className="mc-stats">
                          <div className="mc-stat-item">
                            <span className="mc-stat-value text-indigo-600">{co.jobs}</span>
                            <span className="mc-stat-label">Jobs Posted</span>
                          </div>
                          <div className="mc-stat-item">
                            <span className="mc-stat-value text-emerald-600">{co.hires}</span>
                            <span className="mc-stat-label">Total Hires</span>
                          </div>
                        </div>

                        <div className="mt-auto flex gap-3 pt-6 border-t border-slate-50">
                          <button 
                            onClick={() => setSelectedCompany(co)}
                            className="flex-1 py-3 bg-slate-50 rounded-xl text-xs font-black text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-all"
                          >
                            View Details
                          </button>
                          <button 
                            onClick={() => handleBlock(co.id)}
                            className={`p-3 rounded-xl transition-all ${co.status === 'Active' ? 'bg-rose-50 text-rose-600 hover:bg-rose-500 hover:text-white' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white'}`}
                          >
                            <ShieldOff size={18} />
                          </button>
                          <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-slate-100 transition-all">
                            <MoreVertical size={18} />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div key="table" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
                      <table className="mc-table w-full">
                        <thead>
                          <tr>
                            <th>Company</th>
                            <th>Industry</th>
                            <th>Contact</th>
                            <th>Stats</th>
                            <th>Status</th>
                            <th className="text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {companies.map(co => (
                            <tr key={co.id} className="mc-row">
                              <td>
                                <div className="flex items-center gap-3">
                                  <img src={co.logo} className="w-10 h-10 rounded-xl" alt="" />
                                  <span className="font-black text-slate-900">{co.name}</span>
                                </div>
                              </td>
                              <td>{co.industry}</td>
                              <td>
                                <div className="flex flex-col">
                                  <span className="font-bold text-slate-900">{co.contact}</span>
                                  <span className="text-[10px] text-slate-400 font-bold">{co.email}</span>
                                </div>
                              </td>
                              <td>
                                <div className="flex gap-4">
                                  <span className="text-xs font-bold text-indigo-600">{co.jobs} Jobs</span>
                                  <span className="text-xs font-bold text-emerald-600">{co.hires} Hires</span>
                                </div>
                              </td>
                              <td>
                                <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${co.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                                  {co.status}
                                </span>
                              </td>
                              <td className="text-right">
                                <button onClick={() => setSelectedCompany(co)} className="p-2 hover:bg-indigo-50 text-indigo-600 rounded-lg mr-2"><Eye size={16} /></button>
                                <button className="p-2 hover:bg-slate-100 text-slate-400 rounded-lg"><MoreVertical size={16} /></button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                )
              ) : (
                <motion.div 
                  key="pending"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
                    <table className="mc-table w-full">
                      <thead>
                        <tr>
                          <th>Company</th>
                          <th>Industry</th>
                          <th>Point of Contact</th>
                          <th>Request Date</th>
                          <th className="text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {pending.map(p => (
                          <tr key={p.id} className="mc-row">
                            <td><span className="font-black text-slate-900">{p.name}</span></td>
                            <td>{p.industry}</td>
                            <td>
                              <div className="flex flex-col">
                                <span className="font-bold text-slate-900">{p.contact}</span>
                                <span className="text-[10px] text-slate-400 font-bold">{p.email}</span>
                              </div>
                            </td>
                            <td><span className="text-slate-400 font-bold">{p.date}</span></td>
                            <td className="text-right">
                              <div className="flex justify-end gap-2">
                                <button 
                                  onClick={() => handleApprove(p.id)}
                                  className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-xs font-black hover:bg-emerald-500 hover:text-white transition-all flex items-center gap-2"
                                >
                                  <CheckCircle2 size={14} /> Approve
                                </button>
                                <button className="px-4 py-2 bg-rose-50 text-rose-600 rounded-xl text-xs font-black hover:bg-rose-500 hover:text-white transition-all">
                                  Reject
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

        {/* Detail Modal */}
        <AnimatePresence>
          {selectedCompany && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mc-modal-overlay"
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="mc-modal custom-scrollbar"
              >
                <button 
                  onClick={() => setSelectedCompany(null)}
                  className="absolute top-8 right-8 p-3 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all"
                >
                  <X size={24} />
                </button>

                <div className="flex items-center gap-8 mb-12">
                  <img src={selectedCompany.logo} className="w-24 h-24 rounded-3xl shadow-xl" alt="" />
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-4xl font-black text-slate-900 tracking-tight">{selectedCompany.name}</h2>
                      <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-widest ${selectedCompany.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                        {selectedCompany.status}
                      </span>
                    </div>
                    <p className="text-lg font-bold text-slate-400">{selectedCompany.industry} • Headquarters: USA</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6 mb-12">
                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                    <span className="mc-modal-label">Company Size</span>
                    <p className="text-xl font-black text-slate-900">{selectedCompany.size}</p>
                  </div>
                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                    <span className="mc-modal-label">Jobs Posted</span>
                    <p className="text-xl font-black text-indigo-600">{selectedCompany.jobs} Total</p>
                  </div>
                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                    <span className="mc-modal-label">Success Rate</span>
                    <p className="text-xl font-black text-emerald-600">84% Hired</p>
                  </div>
                </div>

                <div className="mc-modal-section">
                  <span className="mc-modal-label">Active Job Openings</span>
                  <div className="space-y-3">
                    {[
                      { role: 'Senior Software Engineer', location: 'Remote', salary: '₹24 - ₹32 LPA', date: '2 days ago' },
                      { role: 'Product Manager', location: 'Bangalore', salary: '₹18 - ₹25 LPA', date: '5 days ago' },
                    ].map((job, i) => (
                      <div key={i} className="flex items-center justify-between p-5 bg-white border border-slate-100 rounded-3xl hover:border-indigo-100 transition-all cursor-pointer group">
                        <div>
                          <p className="font-black text-slate-900 group-hover:text-indigo-600 transition-colors">{job.role}</p>
                          <p className="text-xs font-bold text-slate-400">{job.location} • {job.salary}</p>
                        </div>
                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{job.date}</span>
                      </div>
                    ))}
                    <button className="w-full py-4 text-sm font-black text-indigo-600 bg-indigo-50 rounded-2xl hover:bg-indigo-100 transition-all mt-2">View All Jobs</button>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-black text-sm hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                    <Mail size={18} /> Contact Recruiter
                  </button>
                  <button className="flex-1 py-4 bg-white border border-slate-200 rounded-2xl font-black text-sm text-slate-700 hover:bg-slate-50 transition-all">
                    Edit Company Info
                  </button>
                  <button 
                    onClick={() => handleBlock(selectedCompany.id)}
                    className="flex-1 py-4 bg-rose-50 text-rose-600 border border-rose-100 rounded-2xl font-black text-sm hover:bg-rose-600 hover:text-white transition-all flex items-center justify-center gap-2"
                  >
                    <ShieldOff size={18} /> {selectedCompany.status === 'Active' ? 'Block Partner' : 'Unblock Partner'}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
};

export default ManageCompanies;
