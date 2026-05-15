import React from 'react';
import { 
  Home, 
  User, 
  Briefcase, 
  FileText, 
  ClipboardList, 
  Mic2, 
  Code2, 
  BarChart3, 
  MessageSquare, 
  Settings, 
  LogOut,
  GraduationCap,
  Zap,
  TrendingUp
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', icon: <Home size={20} />, path: '/student/dashboard' },
    { name: 'My Profile', icon: <User size={20} />, path: '/student/profile' },
    { name: 'Resume AI Analysis', icon: <Zap size={20} />, path: '/student/resume-analysis' },
    { name: 'Placement Predictor', icon: <TrendingUp size={20} />, path: '/student/placement-prediction' },
    { name: 'Job Listings', icon: <Briefcase size={20} />, path: '/student/jobs' },
    { name: 'My Applications', icon: <FileText size={20} />, path: '/student/applications' },
    { name: 'Assessments', icon: <ClipboardList size={20} />, path: '/student/assessments' },
    { name: 'Mock Interview', icon: <Mic2 size={20} />, path: '/student/mock-interview' },
    { name: 'Coding Practice', icon: <Code2 size={20} />, path: '/student/coding' },
    { name: 'Skill Gap Analyzer', icon: <BarChart3 size={20} />, path: '/student/skill-gap' },
    { name: 'AI Chatbot', icon: <MessageSquare size={20} />, path: '/student/chatbot' },
    { name: 'Settings', icon: <Settings size={20} />, path: '/student/settings' },
  ];

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 bg-primary text-white flex flex-col z-50">
      {/* User Info */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-accent p-1.5 rounded-lg">
            <GraduationCap className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-heading font-bold tracking-tight">CampusHire</span>
        </div>
        
        <div className="flex items-center gap-3 mt-8">
          <div className="w-12 h-12 rounded-full bg-indigo-500/20 border border-white/10 flex items-center justify-center font-bold text-lg overflow-hidden">
            <img src="https://ui-avatars.com/api/?name=Sheetanshu+Mohan&background=6366F1&color=fff" alt="Avatar" />
          </div>
          <div className="overflow-hidden">
            <p className="font-bold text-sm truncate">Sheetanshu Mohan</p>
            <p className="text-xs text-indigo-300 truncate">IIT Delhi</p>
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
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive ? 'bg-accent text-white shadow-lg shadow-indigo-500/20' : 'text-indigo-200 hover:bg-white/5 hover:text-white'}`}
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
    </aside>
  );
};

export default Sidebar;
