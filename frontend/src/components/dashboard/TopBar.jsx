import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bell, ChevronDown } from 'lucide-react';

const TopBar = ({ userName, companyName, avatarUrl, hasUnsavedChanges }) => {
  const location = useLocation();
  const isRecruiter = location.pathname.startsWith('/recruiter');
  const notificationsPath = isRecruiter ? '/recruiter/notifications' : '/student/notifications';

  return (
    <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-40 px-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-heading font-extrabold text-primary">
            {userName}
          </h2>
          {hasUnsavedChanges && (
            <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.6)]" title="Unsaved Changes" />
          )}
        </div>
        {companyName && (
          <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-widest rounded-lg">
            {companyName}
          </span>
        )}
      </div>

      <div className="flex items-center gap-6">
        {/* Notifications */}
        <Link to={notificationsPath} className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-all group">
          <Bell size={22} className="group-hover:rotate-12 transition-transform" />
          <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
            3
          </span>
        </Link>

        {/* Profile Dropdown */}
        <button className="flex items-center gap-3 pl-4 border-l border-slate-200 group">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-slate-100 group-hover:border-emerald-500 transition-all shadow-sm">
            <img src={avatarUrl || "https://ui-avatars.com/api/?name=Sarah+Chen&background=10b981&color=fff"} alt="User" />
          </div>
          <ChevronDown size={16} className="text-slate-400 group-hover:text-primary transition-all" />
        </button>
      </div>
    </header>
  );
};

export default TopBar;
