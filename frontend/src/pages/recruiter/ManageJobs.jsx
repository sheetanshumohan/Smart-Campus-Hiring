import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Briefcase, 
  Plus, 
  Search, 
  LayoutGrid, 
  List, 
  MapPin, 
  IndianRupee, 
  Building2, 
  Users, 
  Calendar, 
  AlertTriangle,
  MoreVertical,
  Edit,
  Copy,
  XCircle,
  Trash2,
  Share2,
  X,
  ChevronDown,
  ArrowUpDown,
  Filter,
  CheckCircle2,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import RecruiterSidebar from '../../components/dashboard/RecruiterSidebar';
import TopBar from '../../components/dashboard/TopBar';
import './ManageJobs.css';

const MOCK_JOBS = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    location: 'Bangalore / Remote',
    ctc: '₹18–25 LPA',
    workMode: 'Hybrid',
    openings: 3,
    closesAt: '2026-05-30',
    status: 'Active',
    stats: { apps: 48, shortlisted: 12, interviewed: 4 },
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux'],
    description: 'We are looking for a Senior Frontend Developer to join our core product team...'
  },
  {
    id: '2',
    title: 'Backend Engineer (Node.js)',
    location: 'Pune',
    ctc: '₹15–22 LPA',
    workMode: 'Onsite',
    openings: 5,
    closesAt: '2026-05-18',
    status: 'Active',
    stats: { apps: 124, shortlisted: 25, interviewed: 8 },
    skills: ['Node.js', 'Express', 'MongoDB', 'Redis', 'Docker'],
    description: 'Scale our microservices architecture using Node.js and MongoDB...'
  },
  {
    id: '3',
    title: 'Product Designer',
    location: 'Remote',
    ctc: '₹12–18 LPA',
    workMode: 'Remote',
    openings: 2,
    closesAt: '2026-06-15',
    status: 'Draft',
    stats: { apps: 0, shortlisted: 0, interviewed: 0 },
    skills: ['Figma', 'Adobe XD', 'UI/UX', 'Prototyping'],
    description: 'Lead the design vision for our student assessment portal...'
  },
  {
    id: '4',
    title: 'SDE Intern (Summer 2026)',
    location: 'Bangalore',
    ctc: '₹40k–60k PM',
    workMode: 'Onsite',
    openings: 10,
    closesAt: '2026-05-20',
    status: 'Closed',
    stats: { apps: 350, shortlisted: 80, interviewed: 15 },
    skills: ['Java', 'DSA', 'Problem Solving', 'SQL'],
    description: 'A 2-month summer internship for pre-final year students...'
  }
];

const ManageJobs = () => {
  const [viewMode, setViewMode] = useState('card');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const [selectedJobs, setSelectedJobs] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showCloseModal, setShowCloseModal] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState('');

  // Filter and Sort Logic
  const filteredJobs = useMemo(() => {
    return MOCK_JOBS.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          job.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTab = activeTab === 'All' || job.status === activeTab;
      return matchesSearch && matchesTab;
    });
  }, [searchQuery, activeTab]);

  const stats = {
    active: MOCK_JOBS.filter(j => j.status === 'Active').length,
    apps: MOCK_JOBS.reduce((sum, j) => sum + j.stats.apps, 0),
    interviews: MOCK_JOBS.reduce((sum, j) => sum + j.stats.interviewed, 0),
    closedThisMonth: 3
  };

  const handleCopyLink = (id) => {
    navigator.clipboard.writeText(`https://campushire.com/jobs/${id}`);
    toast.success('Link copied to clipboard!');
  };

  const isClosingSoon = (date) => {
    const diff = Math.ceil((new Date(date) - new Date()) / (1000 * 60 * 60 * 24));
    return diff > 0 && diff <= 5 ? diff : null;
  };

  const toggleJobSelection = (id) => {
    setSelectedJobs(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <RecruiterSidebar />
      
      <main className="flex-1 ml-64 min-h-screen flex flex-col">
        <TopBar userName="Sarah" companyName="Google" />
        
        <div className="mj-container">
          
          {/* Header */}
          <div className="mj-header">
            <div className="mj-title-group">
              <h1 className="text-3xl font-black text-slate-900">My Job Postings</h1>
              <span className="mj-count-badge">{filteredJobs.length} Jobs</span>
            </div>
            <Link to="/recruiter/jobs/create" className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100">
              <Plus size={20} /> Post New Job
            </Link>
          </div>

          {/* Stats Row */}
          <div className="mj-stats-grid">
            {[
              { label: 'Active Jobs', value: stats.active, color: 'text-emerald-500' },
              { label: 'Total Applications', value: stats.apps, color: 'text-indigo-500' },
              { label: 'Interviews Scheduled', value: stats.interviews, color: 'text-amber-500' },
              { label: 'Jobs Closed This Month', value: stats.closedThisMonth, color: 'text-rose-500' }
            ].map(s => (
              <div key={s.label} className="mj-stat-card">
                <p className="mj-stat-label">{s.label}</p>
                <p className={`mj-stat-value ${s.color}`}>{s.value}</p>
              </div>
            ))}
          </div>

          {/* Filters Row */}
          <div className="mj-filters-row">
            <div className="mj-search-box">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search by job title or location..." 
                className="mj-search-input"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="mj-tabs">
              {['All', 'Active', 'Draft', 'Closed', 'Expired'].map(tab => {
                const count = tab === 'All' ? MOCK_JOBS.length : MOCK_JOBS.filter(j => j.status === tab).length;
                return (
                  <button 
                    key={tab}
                    className={`mj-tab ${activeTab === tab ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab} <span className="mj-tab-badge">{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex bg-slate-200 p-1 rounded-xl">
                <button onClick={() => setViewMode('card')} className={`p-2 rounded-lg transition-all ${viewMode === 'card' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`}><LayoutGrid size={18} /></button>
                <button onClick={() => setViewMode('table')} className={`p-2 rounded-lg transition-all ${viewMode === 'table' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`}><List size={18} /></button>
              </div>
            </div>
          </div>

          {/* Job Display */}
          {filteredJobs.length > 0 ? (
            viewMode === 'card' ? (
              <div className="mj-card-grid">
                {filteredJobs.map(job => (
                  <JobCard 
                    key={job.id} 
                    job={job} 
                    onEdit={() => { setEditingJob(job); setIsDrawerOpen(true); }}
                    onCopy={() => handleCopyLink(job.id)}
                    onClose={() => setShowCloseModal(true)}
                    onDelete={() => setShowDeleteModal(true)}
                    isClosingSoon={isClosingSoon}
                  />
                ))}
              </div>
            ) : (
              <div className="mj-table-card">
                <table className="mj-table">
                  <thead>
                    <tr>
                      <th style={{ width: '40px' }}><input type="checkbox" onChange={(e) => setSelectedJobs(e.target.checked ? filteredJobs.map(j => j.id) : [])} /></th>
                      <th>Job Title <ArrowUpDown size={12} className="inline ml-1" /></th>
                      <th>Location</th>
                      <th>CTC</th>
                      <th>Applications</th>
                      <th>Status</th>
                      <th>Closing Date</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredJobs.map(job => (
                      <JobRow 
                        key={job.id} 
                        job={job} 
                        selected={selectedJobs.includes(job.id)}
                        onSelect={() => toggleJobSelection(job.id)}
                        onEdit={() => { setEditingJob(job); setIsDrawerOpen(true); }}
                        onCopy={() => handleCopyLink(job.id)}
                        onClose={() => setShowCloseModal(true)}
                        onDelete={() => setShowDeleteModal(true)}
                        isClosingSoon={isClosingSoon}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            )
          ) : (
            <div className="mj-empty-state">
              <div className="mj-empty-icon">
                {searchQuery ? <Search size={48} /> : <Briefcase size={48} />}
              </div>
              <h2 className="text-2xl font-black text-slate-900 mb-2">{searchQuery ? 'No jobs match your filters' : 'No jobs posted yet'}</h2>
              <p className="text-slate-500 mb-8">{searchQuery ? 'Try clearing your filters or search for something else' : 'Start by posting your first job opening'}</p>
              {searchQuery ? (
                <button onClick={() => { setSearchQuery(''); setActiveTab('All'); }} className="px-6 py-3 bg-slate-900 text-white font-bold rounded-xl">Clear Filters</button>
              ) : (
                <Link to="/recruiter/jobs/create" className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl">+ Post New Job</Link>
              )}
            </div>
          )}

          {/* Bulk Actions Bar */}
          <AnimatePresence>
            {selectedJobs.length > 0 && (
              <motion.div 
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                className="mj-bulk-bar"
              >
                <span className="font-bold text-sm">{selectedJobs.length} jobs selected</span>
                <div className="flex gap-4">
                  <button className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold transition-all"><XCircle size={14} /> Close Selected</button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-rose-500/20 hover:bg-rose-500/40 text-rose-400 rounded-xl text-xs font-bold transition-all"><Trash2 size={14} /> Delete Selected</button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold transition-all">Export CSV</button>
                  <button onClick={() => setSelectedJobs([])} className="text-slate-400 hover:text-white text-xs font-bold">Cancel</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quick Edit Drawer */}
          <AnimatePresence>
            {isDrawerOpen && (
              <>
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsDrawerOpen(false)}
                  className="mj-drawer-overlay"
                />
                <motion.div 
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  className="mj-drawer"
                >
                  <div className="mj-drawer-header">
                    <div>
                      <h2 className="text-xl font-black text-slate-900">Edit Job</h2>
                      <p className="text-xs text-slate-400">{editingJob?.title}</p>
                    </div>
                    <button onClick={() => setIsDrawerOpen(false)} className="p-2 hover:bg-slate-100 rounded-xl text-slate-400"><X size={20} /></button>
                  </div>
                  
                  <div className="mj-drawer-body custom-scrollbar">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Job Title</label>
                      <input type="text" defaultValue={editingJob?.title} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-bold" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Application Deadline</label>
                        <input type="date" defaultValue={editingJob?.closesAt} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-bold" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Openings</label>
                        <input type="number" defaultValue={editingJob?.openings} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-bold" />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">CTC Range</label>
                      <div className="flex items-center gap-4">
                        <input type="text" placeholder="Min" className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-bold" />
                        <span className="text-slate-400">to</span>
                        <input type="text" placeholder="Max" className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-bold" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Job Status</label>
                      <div className="flex bg-slate-100 p-1 rounded-xl">
                        {['Active', 'Closed'].map(s => (
                          <button key={s} className={`flex-1 py-2 rounded-lg text-xs font-black transition-all ${editingJob?.status === s ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`}>{s}</button>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Job Description</label>
                      <textarea className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 min-h-[150px] resize-none" defaultValue={editingJob?.description} />
                    </div>
                  </div>

                  <div className="mj-drawer-footer">
                    <button 
                      onClick={() => { setIsDrawerOpen(false); toast.success('Changes saved successfully!'); }}
                      className="w-full py-4 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
                    >
                      Save Changes
                    </button>
                    <div className="flex justify-between items-center px-2">
                      <Link to={`/recruiter/jobs/edit/${editingJob?.id}`} className="text-xs font-bold text-indigo-600 hover:underline">Open Full Editor</Link>
                      <button onClick={() => setIsDrawerOpen(false)} className="text-xs font-bold text-slate-400 hover:text-slate-600">Cancel</button>
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Modals */}
          <AnimatePresence>
            {showDeleteModal && (
              <Modal 
                title="Delete this job?"
                onClose={() => { setShowDeleteModal(false); setDeleteConfirmation(''); }}
                type="delete"
                confirmText="Delete"
                isConfirmDisabled={deleteConfirmation !== 'Senior Frontend Developer'} // Example logic
                body={
                  <div className="space-y-4">
                    <p className="text-sm text-slate-500">This will permanently delete the job and all associated applications. This cannot be undone.</p>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Type job title to confirm</label>
                      <input 
                        type="text" 
                        placeholder="Senior Frontend Developer"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-rose-500 font-bold"
                        value={deleteConfirmation}
                        onChange={e => setDeleteConfirmation(e.target.value)}
                      />
                    </div>
                  </div>
                }
              />
            )}
            {showCloseModal && (
              <Modal 
                title="Close this job posting?"
                onClose={() => setShowCloseModal(false)}
                type="close"
                confirmText="Yes, Close Job"
                body={
                  <p className="text-sm text-slate-500">Candidates who haven't been reviewed yet will remain in your pipeline. No new applications will be accepted.</p>
                }
              />
            )}
          </AnimatePresence>

        </div>
      </main>
    </div>
  );
};

// Sub-components
const JobCard = ({ job, onEdit, onCopy, onClose, onDelete, isClosingSoon }) => (
  <div className="mj-job-card">
    <div className="mj-card-top">
      <h3 className="text-xl font-black text-slate-900 leading-tight flex-1 mr-4">{job.title}</h3>
      <span className={`mj-status-badge ${job.status.toLowerCase()}`}>{job.status}</span>
    </div>

    <div className="mj-info-grid">
      <div className="mj-info-item"><MapPin size={14} /> {job.location}</div>
      <div className="mj-info-item"><IndianRupee size={14} /> {job.ctc}</div>
      <div className="mj-info-item"><Building2 size={14} /> {job.workMode}</div>
      <div className="mj-info-item"><Users size={14} /> {job.openings} Openings</div>
      <div className={`mj-info-item ${isClosingSoon(job.closesAt) ? 'mj-closing-soon' : ''}`}>
        <Calendar size={14} /> 
        {isClosingSoon(job.closesAt) ? `${isClosingSoon(job.closesAt)} days left ⚠️` : `Closes: ${job.closesAt}`}
      </div>
    </div>

    <div className="mj-mini-stats">
      <div className="mj-mini-stat">
        <span className="mj-mini-stat-label">Applications</span>
        <span className="mj-mini-stat-value">{job.stats.apps}</span>
      </div>
      <div className="mj-mini-stat">
        <span className="mj-mini-stat-label">Shortlisted</span>
        <span className="mj-mini-stat-value">{job.stats.shortlisted}</span>
      </div>
      <div className="mj-mini-stat">
        <span className="mj-mini-stat-label">Interviewed</span>
        <span className="mj-mini-stat-value">{job.stats.interviewed}</span>
      </div>
    </div>

    <div className="mj-skills-row">
      {job.skills.slice(0, 4).map(s => <span key={s} className="mj-skill-chip">{s}</span>)}
      {job.skills.length > 4 && <span className="mj-skill-chip">+{job.skills.length - 4} more</span>}
    </div>

    <div className="mj-card-actions">
      <Link to={`/recruiter/candidates/${job.id}`} className="flex-1 py-3 bg-slate-900 text-white text-xs font-black rounded-xl hover:bg-slate-800 transition-all text-center">
        View Candidates
      </Link>
      <button onClick={onEdit} className="p-3 bg-slate-50 text-slate-400 hover:text-indigo-600 rounded-xl transition-all"><Edit size={18} /></button>
      <div className="relative group">
        <button className="p-3 bg-slate-50 text-slate-400 hover:text-indigo-600 rounded-xl transition-all"><MoreVertical size={18} /></button>
        <div className="absolute right-0 bottom-full mb-2 w-48 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
          <button className="w-full px-4 py-2 text-left text-xs font-bold hover:bg-slate-50 flex items-center gap-2"><Copy size={14} /> Duplicate Job</button>
          <button onClick={onClose} className="w-full px-4 py-2 text-left text-xs font-bold hover:bg-slate-50 flex items-center gap-2"><XCircle size={14} /> Close Job</button>
          <button onClick={onCopy} className="w-full px-4 py-2 text-left text-xs font-bold hover:bg-slate-50 flex items-center gap-2"><Share2 size={14} /> Share Link</button>
          <hr className="my-1 border-slate-100" />
          <button onClick={onDelete} className="w-full px-4 py-2 text-left text-xs font-bold text-rose-500 hover:bg-rose-50 flex items-center gap-2"><Trash2 size={14} /> Delete Job</button>
        </div>
      </div>
    </div>
  </div>
);

const JobRow = ({ job, selected, onSelect, onEdit, onCopy, onClose, onDelete, isClosingSoon }) => (
  <tr>
    <td><input type="checkbox" checked={selected} onChange={onSelect} /></td>
    <td><div className="font-bold text-slate-900">{job.title}</div></td>
    <td><div className="text-xs text-slate-500">{job.location}</div></td>
    <td><div className="text-xs font-bold text-slate-900">{job.ctc}</div></td>
    <td><div className="text-xs font-bold text-slate-900">{job.stats.apps}</div></td>
    <td><div className="text-xs font-bold text-slate-900">{job.stats.shortlisted}</div></td>
    <td><span className={`mj-status-badge ${job.status.toLowerCase()}`}>{job.status}</span></td>
    <td><div className={`text-xs font-bold ${isClosingSoon(job.closesAt) ? 'text-rose-500' : 'text-slate-500'}`}>{job.closesAt}</div></td>
    <td style={{ textAlign: 'right' }}>
      <div className="flex items-center justify-end gap-2">
        <Link to={`/recruiter/candidates/${job.id}`} className="text-xs font-black text-indigo-600 hover:underline">Candidates</Link>
        <button onClick={onEdit} className="p-1.5 text-slate-400 hover:text-indigo-600"><Edit size={16} /></button>
        <button className="p-1.5 text-slate-400 hover:text-indigo-600"><MoreVertical size={16} /></button>
      </div>
    </td>
  </tr>
);

const Modal = ({ title, body, onClose, type, confirmText, isConfirmDisabled }) => (
  <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
    <motion.div 
      initial={{ scale: 0.95, opacity: 0 }} 
      animate={{ scale: 1, opacity: 1 }} 
      exit={{ scale: 0.95, opacity: 0 }}
      className="bg-white rounded-[40px] p-8 w-full max-w-md relative z-10 shadow-2xl"
    >
      <div className={`w-12 h-12 ${type === 'delete' ? 'bg-rose-50 text-rose-500' : 'bg-amber-50 text-amber-500'} rounded-2xl flex items-center justify-center mb-6`}>
        {type === 'delete' ? <Trash2 size={24} /> : <AlertTriangle size={24} />}
      </div>
      <h3 className="text-2xl font-black text-slate-900 mb-4">{title}</h3>
      <div className="mb-8">{body}</div>
      <div className="flex gap-4">
        <button onClick={onClose} className="flex-1 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl">Cancel</button>
        <button 
          disabled={isConfirmDisabled}
          className={`flex-1 py-4 text-white font-bold rounded-2xl shadow-xl transition-all ${type === 'delete' ? 'bg-rose-500 hover:bg-rose-600' : 'bg-indigo-600 hover:bg-indigo-700'} disabled:opacity-50`}
        >
          {confirmText}
        </button>
      </div>
    </motion.div>
  </div>
);

export default ManageJobs;
