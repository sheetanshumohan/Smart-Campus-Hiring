import React from 'react';
import { 
  Home, 
  Briefcase, 
  PlusCircle, 
  ClipboardList, 
  Users, 
  Calendar, 
  BarChart2, 
  Cpu, 
  Building2, 
  Settings, 
  LogOut,
  GraduationCap
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const RecruiterSidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', icon: <Home size={20} />, path: '/recruiter/dashboard' },
    { name: 'Post a Job', icon: <PlusCircle size={20} />, path: '/recruiter/jobs/create' },
    { name: 'Manage Jobs', icon: <Briefcase size={20} />, path: '/recruiter/jobs' },
    { name: 'Candidate Pool', icon: <Users size={20} />, path: '/recruiter/candidates/default' },
    { name: 'Interview Schedule', icon: <Calendar size={20} />, path: '/recruiter/schedule' },
    { name: 'Analytics', icon: <BarChart2 size={20} />, path: '/recruiter/analytics' },
    { name: 'AI Candidate Ranking', icon: <Cpu size={20} />, path: '/recruiter/ai-ranking/:jobId' },
    { name: 'Company Profile', icon: <Building2 size={20} />, path: '/recruiter/company-profile' },
    { name: 'Settings', icon: <Settings size={20} />, path: '/recruiter/settings' },
  ];

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 bg-slate-900 text-white flex flex-col z-50">
      {/* Brand Info */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-emerald-500 p-1.5 rounded-lg">
            <Briefcase className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-heading font-bold tracking-tight">CampusHire</span>
        </div>
        
        <div className="flex items-center gap-3 mt-8">
          <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-white/10 flex items-center justify-center font-bold text-lg overflow-hidden">
            <img src="https://ui-avatars.com/api/?name=Sarah+Chen&background=10b981&color=fff" alt="Avatar" />
          </div>
          <div className="overflow-hidden">
            <p className="font-bold text-sm truncate">Sarah Chen</p>
            <p className="text-xs text-emerald-400 truncate">Google HR</p>
          </div>
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.name} 
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
            >
              <span className={`transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                {item.icon}
              </span>
              <span className="text-sm font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-white/10">
        <Link 
          to="/login"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-rose-300 hover:bg-rose-500/10 hover:text-rose-400 transition-all group"
        >
          <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Logout</span>
        </Link>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.1);
          border-radius: 10px;
        }
      `}</style>
    </aside>
  );
};

export default RecruiterSidebar;
