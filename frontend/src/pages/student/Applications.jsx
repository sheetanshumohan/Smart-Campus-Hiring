import React, { useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import TopBar from '../../components/dashboard/TopBar';
import { 
  FileText, 
  Search, 
  LayoutGrid, 
  List, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  Calendar, 
  ChevronRight, 
  X, 
  AlertCircle,
  MoreVertical,
  Download,
  Trash2,
  Building2,
  MapPin,
  DollarSign
} from 'lucide-react';
import toast from 'react-hot-toast';

const mockApplications = [
  { id: 1, company: "Google", role: "Software Engineer", date: "12 May 2026", status: "Applied", ctc: "24-32 LPA", logo: "G", color: "bg-blue-500" },
  { id: 2, company: "Meta", role: "Product Manager", date: "10 May 2026", status: "Interview", dateDetail: "Scheduled for 15 May, 4:00 PM", active: 4, ctc: "28-35 LPA", logo: "M", color: "bg-indigo-500" },
  { id: 3, company: "Netflix", role: "Full Stack Dev", date: "08 May 2026", status: "Assessment", dateDetail: "Complete by 14 May", active: 3, ctc: "20-26 LPA", logo: "N", color: "bg-rose-500" },
  { id: 4, company: "Amazon", role: "SDE Intern", date: "05 May 2026", status: "Shortlisted", dateDetail: "Assessment coming soon", active: 2, ctc: "1.2L / mo", logo: "A", color: "bg-amber-500" },
  { id: 5, company: "Microsoft", role: "Data Scientist", date: "01 May 2026", status: "Offered", ctc: "30-36 LPA", logo: "M", color: "bg-emerald-500" },
  { id: 6, company: "Apple", role: "iOS Developer", date: "28 Apr 2026", status: "Rejected", ctc: "25-30 LPA", logo: "A", color: "bg-slate-500" },
];

const stages = ["Applied", "Shortlisted", "Assessment", "Interview", "Offered", "Rejected"];

const Applications = () => {
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' or 'table'
  const [activeTab, setActiveTab] = useState('All');
  const [selectedApp, setSelectedApp] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const filteredApps = activeTab === 'All' 
    ? mockApplications 
    : mockApplications.filter(app => app.status === activeTab);

  const openDetails = (app) => {
    setSelectedApp(app);
    setIsDrawerOpen(true);
  };

  const closeDetails = () => {
    setIsDrawerOpen(false);
  };

  const handleWithdraw = () => {
    toast.error('Application withdrawal feature coming soon!');
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-body">
      <Sidebar />
      
      <main className="flex-1 ml-64 min-h-screen flex flex-col relative overflow-hidden">
        <TopBar userName="Sheetanshu" />
        
        <div className="p-8 space-y-8 animate-in fade-in duration-700">
          
          {/* HEADER SECTION */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-heading font-extrabold text-primary">My Applications</h1>
                <span className="px-3 py-1 bg-accent text-white text-xs font-bold rounded-full">{mockApplications.length}</span>
              </div>
              <p className="text-slate-500">Track and manage your ongoing recruitment processes.</p>
            </div>
            
            <div className="flex items-center gap-4">
              {/* View Toggle */}
              <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
                <button 
                  onClick={() => setViewMode('kanban')}
                  className={`p-2.5 rounded-lg transition-all ${viewMode === 'kanban' ? 'bg-accent text-white shadow-lg shadow-indigo-100' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  <LayoutGrid size={20} />
                </button>
                <button 
                  onClick={() => setViewMode('table')}
                  className={`p-2.5 rounded-lg transition-all ${viewMode === 'table' ? 'bg-accent text-white shadow-lg shadow-indigo-100' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  <List size={20} />
                </button>
              </div>
              
              <button className="px-5 py-3 bg-white border border-slate-200 rounded-xl font-bold text-sm text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-2 shadow-sm">
                <Download size={18} /> Export History
              </button>
            </div>
          </div>

          {/* STATS ROW */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatBox label="Total Applied" value="12" icon={<FileText className="text-blue-500" />} color="blue" />
            <StatBox label="Shortlisted" value="4" icon={<CheckCircle2 className="text-amber-500" />} color="amber" />
            <StatBox label="Offers Received" value="1" icon={<DollarSign className="text-emerald-500" />} color="emerald" />
            <StatBox label="Rejected" value="2" icon={<XCircle className="text-rose-500" />} color="rose" />
          </div>

          {/* FILTER TABS */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-slate-200 pb-px">
            {['All', ...stages].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-sm font-bold whitespace-nowrap transition-all border-b-2 ${activeTab === tab ? 'border-accent text-accent' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* MAIN CONTENT AREA */}
          {viewMode === 'kanban' ? (
            <div className="flex gap-6 overflow-x-auto pb-8 custom-scrollbar">
              {stages.map(stage => (
                <div key={stage} className="flex-shrink-0 w-80 space-y-4">
                  <div className="flex items-center justify-between px-2">
                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                      {stage} <span className="w-5 h-5 bg-slate-200 text-slate-600 rounded-full text-[10px] flex items-center justify-center font-bold">
                        {mockApplications.filter(a => a.status === stage).length}
                      </span>
                    </h3>
                    <button className="text-slate-300 hover:text-slate-500"><MoreVertical size={16} /></button>
                  </div>
                  
                  <div className="space-y-4 min-h-[500px] p-2 bg-slate-100/50 rounded-2xl border border-dashed border-slate-200">
                    {mockApplications.filter(a => a.status === stage).map(app => (
                      <div 
                        key={app.id} 
                        onClick={() => openDetails(app)}
                        className={`bg-white p-5 rounded-2xl border-l-4 border-y border-r border-slate-100 hover:border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group ${getStatusBorder(app.status)} shadow-sm`}
                      >
                        <div className="flex items-center gap-3 mb-4">
                          <div className={`w-10 h-10 rounded-xl ${app.color} text-white flex items-center justify-center font-bold shadow-sm`}>
                            {app.logo}
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-primary group-hover:text-accent transition-colors">{app.role}</h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase">{app.company}</p>
                          </div>
                        </div>
                        
                        <div className="flex flex-col gap-3">
                          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                            <Calendar size={14} /> Applied: {app.date}
                          </div>
                          {app.dateDetail && (
                            <div className={`p-2 rounded-lg text-[10px] font-bold flex items-center gap-2 ${app.status === 'Interview' ? 'bg-indigo-50 text-indigo-600' : 'bg-amber-50 text-amber-600'}`}>
                              <Clock size={12} /> {app.dateDetail}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Company</th>
                    <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Job Title</th>
                    <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Applied Date</th>
                    <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                    <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">CTC</th>
                    <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredApps.map(app => (
                    <tr key={app.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg ${app.color} text-white flex items-center justify-center font-bold text-xs`}>{app.logo}</div>
                          <span className="font-bold text-primary">{app.company}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-sm font-medium text-slate-600">{app.role}</td>
                      <td className="px-8 py-5 text-sm text-slate-400">{app.date}</td>
                      <td className="px-8 py-5">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${getStatusStyles(app.status)}`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-sm font-bold text-slate-700">{app.ctc}</td>
                      <td className="px-8 py-5 text-right">
                        <button 
                          onClick={() => openDetails(app)}
                          className="px-4 py-2 text-xs font-bold text-accent hover:bg-indigo-50 rounded-lg transition-all"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* DETAILS DRAWER */}
        {isDrawerOpen && (
          <div className="fixed inset-0 z-[100] flex justify-end">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={closeDetails} />
            <div className="relative w-full max-w-xl bg-white h-screen shadow-2xl animate-in slide-in-from-right duration-500 overflow-y-auto custom-scrollbar flex flex-col">
              
              {/* Drawer Header */}
              <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl ${selectedApp.color} text-white flex items-center justify-center text-xl font-bold shadow-lg shadow-indigo-100`}>
                    {selectedApp.logo}
                  </div>
                  <div>
                    <h2 className="text-2xl font-heading font-extrabold text-primary">{selectedApp.role}</h2>
                    <p className="text-sm font-bold text-accent">{selectedApp.company}</p>
                  </div>
                </div>
                <button onClick={closeDetails} className="p-2 text-slate-400 hover:bg-white rounded-full shadow-sm border border-slate-100">
                  <X size={20} />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="p-8 flex-1 space-y-10">
                
                {/* Timeline */}
                <section className="space-y-6">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Application Timeline</h3>
                  <div className="relative flex justify-between items-start pt-4 before:absolute before:top-8 before:left-0 before:right-0 before:h-0.5 before:bg-slate-100">
                    {stages.slice(0, 5).map((stage, i) => {
                      const isActive = i <= (selectedApp.active || 0);
                      const isCurrent = i === (selectedApp.active || 0);
                      return (
                        <div key={stage} className="relative z-10 flex flex-col items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${isActive ? 'bg-accent border-accent text-white shadow-lg shadow-indigo-100 scale-110' : 'bg-white border-slate-200 text-slate-300'}`}>
                            {isActive ? <CheckCircle2 size={16} /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />}
                          </div>
                          <span className={`text-[10px] font-bold uppercase transition-colors ${isActive ? 'text-primary' : 'text-slate-400'}`}>
                            {stage}
                          </span>
                          {isCurrent && <div className="absolute -top-1 w-2 h-2 bg-accent rounded-full animate-ping" />}
                        </div>
                      );
                    })}
                  </div>
                </section>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Package Offered</p>
                    <p className="text-sm font-extrabold text-primary">{selectedApp.ctc}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Job Location</p>
                    <p className="text-sm font-extrabold text-primary">Bangalore, IN</p>
                  </div>
                </div>

                {/* Recruiter Notes */}
                <section className="space-y-4">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <AlertCircle size={16} className="text-accent" /> Recruiter Notes
                  </h3>
                  <div className="p-5 bg-indigo-50/50 border border-indigo-100 rounded-2xl text-sm text-slate-600 leading-relaxed italic">
                    "We were impressed with your technical round performance. The next step is a deep dive into system design with our engineering manager."
                  </div>
                </section>

                {/* Info List */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm text-slate-500">
                    <Building2 size={18} className="text-slate-300" /> 
                    <span>HQ: San Francisco, CA</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-500">
                    <MapPin size={18} className="text-slate-300" /> 
                    <span>Type: Online Recruitment</span>
                  </div>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="p-8 border-t border-slate-100 bg-slate-50/50 flex gap-4">
                {selectedApp.status === 'Offered' && (
                  <button className="flex-1 py-4 bg-emerald-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 shadow-lg shadow-emerald-100 transition-all">
                    <Download size={20} /> Download Offer
                  </button>
                )}
                <button 
                  onClick={handleWithdraw}
                  className="px-6 py-4 border border-rose-100 text-rose-500 rounded-xl font-bold hover:bg-rose-50 transition-all flex items-center justify-center gap-2"
                >
                  <Trash2 size={20} /> Withdraw
                </button>
                <button className="flex-1 py-4 bg-primary text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 shadow-xl shadow-slate-200 transition-all">
                  Contact Recruiter
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

const StatBox = ({ label, value, icon, color }) => {
  const colors = {
    blue: "bg-blue-50 border-blue-100 text-blue-600",
    amber: "bg-amber-50 border-amber-100 text-amber-600",
    emerald: "bg-emerald-50 border-emerald-100 text-emerald-600",
    rose: "bg-rose-50 border-rose-100 text-rose-600"
  };
  
  return (
    <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between group hover:border-accent transition-all">
      <div className="space-y-1">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</p>
        <h4 className="text-3xl font-heading font-extrabold text-primary">{value}</h4>
      </div>
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300 ${colors[color] || 'bg-slate-50'}`}>
        {icon}
      </div>
    </div>
  );
};

const getStatusStyles = (status) => {
  switch (status) {
    case 'Offered': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
    case 'Interview': return 'bg-indigo-50 text-indigo-600 border-indigo-100';
    case 'Assessment': return 'bg-rose-50 text-rose-600 border-rose-100';
    case 'Shortlisted': return 'bg-amber-50 text-amber-600 border-amber-100';
    case 'Rejected': return 'bg-slate-50 text-slate-500 border-slate-200';
    default: return 'bg-blue-50 text-blue-600 border-blue-100';
  }
};

const getStatusBorder = (status) => {
  switch (status) {
    case 'Offered': return 'border-l-emerald-500';
    case 'Interview': return 'border-l-indigo-500';
    case 'Assessment': return 'border-l-rose-500';
    case 'Shortlisted': return 'border-l-amber-500';
    case 'Rejected': return 'border-l-slate-400';
    default: return 'border-l-blue-500';
  }
};

export default Applications;
