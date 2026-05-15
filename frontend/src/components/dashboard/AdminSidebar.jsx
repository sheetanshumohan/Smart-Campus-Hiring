import React from 'react';
import { 
  LayoutDashboard, 
  Building2, 
  GraduationCap, 
  Briefcase, 
  ClipboardList, 
  Calendar, 
  BarChart3, 
  Cpu, 
  Users, 
  Settings, 
  LogOut,
  ShieldCheck
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const AdminSidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/admin/dashboard' },
    { name: 'Companies', icon: <Building2 size={20} />, path: '/admin/companies' },
    { name: 'Students', icon: <GraduationCap size={20} />, path: '/admin/students' },
    { name: 'Jobs', icon: <Briefcase size={20} />, path: '/admin/jobs' },
    { name: 'Assessments', icon: <ClipboardList size={20} />, path: '/admin/assessments' },
    { name: 'Events', icon: <Calendar size={20} />, path: '/admin/events' },
    { name: 'Analytics', icon: <BarChart3 size={20} />, path: '/admin/analytics' },
    { name: 'AI Settings', icon: <Cpu size={20} />, path: '/admin/ai-settings' },
    { name: 'User Management', icon: <Users size={20} />, path: '/admin/user-management' },
    { name: 'System Settings', icon: <Settings size={20} />, path: '/admin/system-settings' },
  ];

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 bg-slate-950 text-white flex flex-col z-50">
      {/* Brand Info */}
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-indigo-600 p-2 rounded-xl">
            <ShieldCheck className="text-white w-6 h-6" />
          </div>
          <div>
            <span className="text-lg font-black tracking-tight block">CampusHire</span>
            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Admin Control</span>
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
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-500 hover:bg-white/5 hover:text-white'}`}
            >
              <span className={`transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                {item.icon}
              </span>
              <span className="text-sm font-bold">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-white/5">
        <Link 
          to="/login"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-all group"
        >
          <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
          <span className="text-sm font-bold">Sign Out</span>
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
          background: rgba(255,255,255,0.05);
          border-radius: 10px;
        }
      `}</style>
    </aside>
  );
};

export default AdminSidebar;
