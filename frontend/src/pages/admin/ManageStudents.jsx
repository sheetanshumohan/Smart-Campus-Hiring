import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Plus, 
  MoreVertical, 
  Eye, 
  Edit3, 
  Trash2, 
  X,
  Mail,
  UserCheck,
  ShieldAlert,
  Key,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Users,
  GraduationCap,
  Calendar,
  Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import AdminSidebar from '../../components/dashboard/AdminSidebar';
import TopBar from '../../components/dashboard/TopBar';
import './ManageStudents.css';

const ManageStudents = () => {
  const [students, setStudents] = useState([
    { id: 1, roll: '2021CS101', name: 'Sheetanshu Mohan', email: 'sheetanshu.m@iitd.ac.in', branch: 'CS', year: '4th', cgpa: 8.4, completion: 92, apps: 12, status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Sheetanshu+Mohan&background=6366f1&color=fff' },
    { id: 2, roll: '2021IT105', name: 'Ananya Sharma', email: 'ananya.s@iitd.ac.in', branch: 'IT', year: '4th', cgpa: 9.1, completion: 100, apps: 8, status: 'Placed', avatar: 'https://ui-avatars.com/api/?name=Ananya+Sharma&background=10b981&color=fff' },
    { id: 3, roll: '2021EE112', name: 'Rahul Verma', email: 'rahul.v@iitd.ac.in', branch: 'EE', year: '3rd', cgpa: 7.5, completion: 45, apps: 0, status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Rahul+Verma&background=3b82f6&color=fff' },
    { id: 4, roll: '2021ME145', name: 'Priya Singh', email: 'priya.s@iitd.ac.in', branch: 'ME', year: '4th', cgpa: 8.2, completion: 85, apps: 15, status: 'Opted Out', avatar: 'https://ui-avatars.com/api/?name=Priya+Singh&background=94a3b8&color=fff' },
    { id: 5, roll: '2021CS108', name: 'Ishaan Gupta', email: 'ishaan.g@iitd.ac.in', branch: 'CS', year: '4th', cgpa: 7.9, completion: 90, apps: 20, status: 'Placed', avatar: 'https://ui-avatars.com/api/?name=Ishaan+Gupta&background=6366f1&color=fff' },
    { id: 6, roll: '2021CE120', name: 'Sneha Kapur', email: 'sneha.k@iitd.ac.in', branch: 'CE', year: '4th', cgpa: 8.8, completion: 95, apps: 10, status: 'Active', avatar: 'https://ui-avatars.com/api/?name=Sneha+Kapur&background=10b981&color=fff' },
  ]);

  const [selectedIds, setSelectedIds] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeStudent, setActiveStudent] = useState(null);
  const [search, setSearch] = useState('');

  const toggleSelect = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const selectAll = (e) => {
    setSelectedIds(e.target.checked ? students.map(s => s.id) : []);
  };

  const openDrawer = (student) => {
    setActiveStudent(student);
    setDrawerOpen(true);
  };

  const updateStatus = (id, newStatus) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status: newStatus } : s));
    toast.success(`Status updated to ${newStatus}`);
    if (activeStudent && activeStudent.id === id) {
      setActiveStudent({ ...activeStudent, status: newStatus });
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex-1 ml-64 flex flex-col h-full relative">
        <TopBar userName="Admin Panel" />

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="ms-container">
            
            {/* Modern Header */}
            <div className="ms-header">
              <div className="ms-title-group">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-indigo-600 rounded-xl text-white">
                    <GraduationCap size={24} />
                  </div>
                  <h1 className="text-slate-900">Student Directory</h1>
                </div>
                <p className="text-slate-500">Manage institutional student data, verify profiles, and track placement cycles.</p>
              </div>
              <div className="flex gap-4">
                <button className="px-6 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-black text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-2 shadow-sm">
                  <Download size={18} className="text-slate-400" /> Export List
                </button>
                <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-sm font-black hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 flex items-center gap-2">
                  <Plus size={18} /> New Student
                </button>
              </div>
            </div>

            {/* Premium Filters */}
            <div className="ms-filters">
              <div className="ms-search">
                <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  className="ms-search-input"
                  placeholder="Search by name, email, roll number..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
              <div className="flex gap-3">
                <select className="ms-filter-select">
                  <option>Branch: All</option>
                  <option>CS</option>
                  <option>IT</option>
                </select>
                <select className="ms-filter-select">
                  <option>Year: All</option>
                  <option>2026</option>
                  <option>2025</option>
                </select>
                <select className="ms-filter-select">
                  <option>Status: All</option>
                  <option>Placed</option>
                  <option>Active</option>
                </select>
              </div>
            </div>

            {/* Modern Table Layout */}
            <div className="ms-table-wrapper">
              <table className="ms-table">
                <thead>
                  <tr>
                    <th className="w-10">
                      <input 
                        type="checkbox" 
                        className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        onChange={selectAll} 
                        checked={selectedIds.length === students.length && students.length > 0} 
                      />
                    </th>
                    <th>Roll Number</th>
                    <th>Student Details</th>
                    <th>Academics</th>
                    <th>Progress</th>
                    <th>Placement</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student, i) => (
                    <motion.tr 
                      key={student.id} 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="ms-row"
                    >
                      <td>
                        <input 
                          type="checkbox" 
                          className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                          checked={selectedIds.includes(student.id)} 
                          onChange={() => toggleSelect(student.id)} 
                        />
                      </td>
                      <td className="font-mono text-[11px] font-black text-slate-400">{student.roll}</td>
                      <td>
                        <div className="flex items-center gap-4">
                          <img src={student.avatar} className="w-10 h-10 rounded-xl" alt="" />
                          <div>
                            <p className="font-black text-slate-900 cursor-pointer hover:text-indigo-600 transition-colors" onClick={() => openDrawer(student)}>{student.name}</p>
                            <p className="text-[10px] text-slate-400 font-bold">{student.email}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="flex flex-col">
                          <span className="font-black text-slate-900 text-xs">{student.branch} | {student.year}</span>
                          <span className="text-[10px] font-bold text-slate-400">CGPA: {student.cgpa}</span>
                        </div>
                      </td>
                      <td>
                        <div className="flex flex-col gap-1.5 w-24">
                          <div className="flex justify-between text-[9px] font-black uppercase text-slate-400 tracking-widest">
                            <span>Profile</span>
                            <span>{student.completion}%</span>
                          </div>
                          <div className="h-1.5 bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${student.completion}%` }}
                              transition={{ duration: 1, delay: 0.5 }}
                              className="h-full bg-indigo-500 rounded-full" 
                            />
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className={`ms-badge ${
                          student.status === 'Placed' ? 'bg-emerald-50 text-emerald-600' : 
                          student.status === 'Active' ? 'bg-blue-50 text-blue-600' : 
                          'bg-slate-100 text-slate-500'
                        }`}>
                          {student.status}
                        </span>
                      </td>
                      <td className="text-right">
                        <div className="flex justify-end gap-1">
                          <button className="p-2.5 hover:bg-slate-100 rounded-xl text-slate-400 hover:text-slate-900 transition-all" onClick={() => openDrawer(student)}><Eye size={16} /></button>
                          <button className="p-2.5 hover:bg-slate-100 rounded-xl text-slate-400 hover:text-slate-900 transition-all"><Edit3 size={16} /></button>
                          <button className="p-2.5 hover:bg-rose-50 rounded-xl text-slate-400 hover:text-rose-500 transition-all"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex justify-between items-center mt-8 px-4">
              <div className="flex items-center gap-3">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Page 1 of 12</p>
                <div className="w-px h-4 bg-slate-200" />
                <p className="text-xs font-bold text-slate-400">{students.length} students found</p>
              </div>
              <div className="flex gap-2">
                <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-slate-900 transition-all"><ChevronLeft size={18} /></button>
                <button className="px-5 py-3 bg-slate-900 text-white rounded-xl text-xs font-black">1</button>
                <button className="px-5 py-3 bg-white border border-slate-200 rounded-xl text-xs font-black text-slate-600 hover:bg-slate-50">2</button>
                <button className="px-5 py-3 bg-white border border-slate-200 rounded-xl text-xs font-black text-slate-600 hover:bg-slate-50">3</button>
                <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-slate-900 transition-all"><ChevronRight size={18} /></button>
              </div>
            </div>

          </div>
        </div>

        {/* Bulk Action Pill */}
        <AnimatePresence>
          {selectedIds.length > 0 && (
            <motion.div 
              initial={{ y: 100, x: "-50%", opacity: 0 }}
              animate={{ y: 0, x: "-50%", opacity: 1 }}
              exit={{ y: 100, x: "-50%", opacity: 0 }}
              className="ms-bulk-toolbar"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-[10px] font-black">
                  {selectedIds.length}
                </div>
                <span className="text-sm font-black tracking-tight">Students Selected</span>
              </div>
              <div className="h-6 w-px bg-white/20" />
              <div className="flex gap-6">
                <button className="flex items-center gap-2 text-xs font-black hover:text-indigo-400 transition-colors uppercase tracking-widest"><Mail size={16} /> Email</button>
                <button className="flex items-center gap-2 text-xs font-black hover:text-indigo-400 transition-colors uppercase tracking-widest"><Download size={16} /> Export</button>
                <button className="flex items-center gap-2 text-xs font-black hover:text-rose-400 transition-colors uppercase tracking-widest" onClick={() => setSelectedIds([])}><X size={16} /> Cancel</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modern Profile Drawer */}
        <AnimatePresence>
          {drawerOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setDrawerOpen(false)}
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[1000]"
              />
              <motion.div 
                initial={{ x: '100%', opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: '100%', opacity: 0 }}
                transition={{ type: 'spring', damping: 30, stiffness: 200 }}
                className="ms-drawer"
              >
                <div className="ms-drawer-header">
                  <div className="flex items-center gap-5">
                    <div className="relative">
                      <img src={activeStudent.avatar} className="w-20 h-20 rounded-3xl shadow-xl border-4 border-white" alt="" />
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 border-4 border-white rounded-full" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-slate-900 tracking-tight">{activeStudent.name}</h2>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs font-bold text-slate-400">{activeStudent.roll}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300" />
                        <span className="text-xs font-black text-indigo-600">{activeStudent.branch} Branch</span>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => setDrawerOpen(false)} className="p-3 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all"><X size={20} /></button>
                </div>

                <div className="ms-drawer-content custom-scrollbar">
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="p-5 bg-slate-50 rounded-3xl border border-slate-100">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Academic CGPA</p>
                      <p className="text-xl font-black text-slate-900">{activeStudent.cgpa} <span className="text-xs text-slate-300 font-bold">/ 10.0</span></p>
                    </div>
                    <div className="p-5 bg-slate-50 rounded-3xl border border-slate-100">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Applications</p>
                      <p className="text-xl font-black text-slate-900">{activeStudent.apps} <span className="text-xs text-slate-300 font-bold">Applied</span></p>
                    </div>
                  </div>

                  <div className="mb-10">
                    <span className="ms-drawer-label mb-4">Account Control</span>
                    <div className="flex gap-3">
                      <button 
                        onClick={() => updateStatus(activeStudent.id, 'Placed')}
                        className={`flex-1 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest border transition-all ${activeStudent.status === 'Placed' ? 'bg-emerald-500 text-white border-emerald-500 shadow-lg shadow-emerald-200' : 'bg-white text-slate-400 border-slate-200 hover:border-emerald-500'}`}
                      >
                        <CheckCircle2 size={16} className="inline mr-2" /> Mark Placed
                      </button>
                      <button 
                        onClick={() => updateStatus(activeStudent.id, 'Opted Out')}
                        className={`flex-1 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest border transition-all ${activeStudent.status === 'Opted Out' ? 'bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-200' : 'bg-white text-slate-400 border-slate-200 hover:border-slate-900'}`}
                      >
                        <X size={16} className="inline mr-2" /> Opted Out
                      </button>
                    </div>
                  </div>

                  <div className="mb-10">
                    <div className="flex justify-between items-center mb-4">
                      <span className="ms-drawer-label mb-0">Recent Applications</span>
                      <button className="text-[10px] font-black text-indigo-600 hover:underline uppercase tracking-widest">See All</button>
                    </div>
                    <div className="space-y-3">
                      {[
                        { co: 'Google', r: 'Software Engineer', s: 'In Review', d: '2 days ago', l: 'https://ui-avatars.com/api/?name=Google&background=4285F4&color=fff' },
                        { co: 'Amazon', r: 'Cloud Associate', s: 'Rejected', d: '1 week ago', l: 'https://ui-avatars.com/api/?name=Amazon&background=FF9900&color=fff' },
                      ].map((app, i) => (
                        <div key={i} className="flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-3xl hover:border-indigo-100 transition-all group">
                          <img src={app.l} className="w-10 h-10 rounded-xl" alt="" />
                          <div className="flex-1">
                            <p className="text-sm font-black text-slate-900">{app.co}</p>
                            <p className="text-[10px] font-bold text-slate-400">{app.r} • {app.d}</p>
                          </div>
                          <span className={`text-[9px] font-black px-3 py-1.5 rounded-xl uppercase tracking-tighter ${app.s === 'In Review' ? 'bg-indigo-50 text-indigo-600' : 'bg-rose-50 text-rose-600'}`}>
                            {app.s}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="ms-drawer-label mb-4">Quick Admin Actions</span>
                    <div className="grid grid-cols-2 gap-3">
                      <button className="flex items-center justify-center gap-2 py-4 bg-slate-50 rounded-2xl text-[10px] font-black text-slate-600 hover:bg-indigo-600 hover:text-white transition-all uppercase tracking-widest"><Mail size={14} /> Send Mail</button>
                      <button className="flex items-center justify-center gap-2 py-4 bg-slate-50 rounded-2xl text-[10px] font-black text-slate-600 hover:bg-amber-500 hover:text-white transition-all uppercase tracking-widest"><Key size={14} /> Reset Pass</button>
                      <button className="flex items-center justify-center gap-2 py-4 bg-rose-50 rounded-2xl text-[10px] font-black text-rose-600 hover:bg-rose-600 hover:text-white transition-all uppercase tracking-widest col-span-2"><ShieldAlert size={14} /> Suspend Student Account</button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
};

export default ManageStudents;
