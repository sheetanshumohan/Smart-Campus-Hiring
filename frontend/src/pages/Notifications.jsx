import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Bell, 
  Briefcase, 
  ClipboardList, 
  Calendar, 
  Info, 
  CheckCircle2, 
  Trash2, 
  Clock,
  MoreVertical,
  Check,
  Zap,
  UserCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import Sidebar from '../components/dashboard/Sidebar';
import RecruiterSidebar from '../components/dashboard/RecruiterSidebar';
import TopBar from '../components/dashboard/TopBar';
import './Notifications.css';

const NotificationsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isRecruiter = location.pathname.startsWith('/recruiter');
  
  const [activeTab, setActiveTab] = useState('All');
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'Application',
      title: 'TCS Shortlisted You',
      desc: 'Congratulations! TCS has shortlisted you for the Software Engineer role. Check your dashboard for next steps.',
      time: '2 hours ago',
      isRead: false,
      icon: <Briefcase size={20} />,
      color: 'bg-indigo-100 text-indigo-600',
      link: isRecruiter ? '/recruiter/candidates/tcs' : '/student/applications'
    },
    {
      id: 2,
      type: 'Job',
      title: 'New Job Matching Your Profile',
      desc: 'Infosys is hiring React Developers. Based on your skills in React and Tailwind, this is a 95% match!',
      time: '5 hours ago',
      isRead: false,
      icon: <Zap size={20} />,
      color: 'bg-amber-100 text-amber-600',
      link: '/student/jobs'
    },
    {
      id: 3,
      type: 'Assessment',
      title: 'Assessment Due Soon',
      desc: 'Wipro MCQ Test for the Graduate Trainee role is due in 24 hours. Don\'t miss the deadline.',
      time: 'Yesterday',
      isRead: true,
      icon: <ClipboardList size={20} />,
      color: 'bg-rose-100 text-rose-600',
      link: '/student/assessments'
    },
    {
      id: 4,
      type: 'Interview',
      title: 'Interview Scheduled',
      desc: 'Your HR round with Accenture is scheduled for Tomorrow at 11:00 AM. A meeting link has been sent to your email.',
      time: '1 day ago',
      isRead: false,
      icon: <Calendar size={20} />,
      color: 'bg-emerald-100 text-emerald-600',
      link: isRecruiter ? '/recruiter/schedule' : '/student/dashboard'
    },
    {
      id: 5,
      type: 'System',
      title: 'AI Analysis Ready',
      desc: 'Your recent resume AI analysis is ready. We have found 5 areas to improve your ATS score.',
      time: '2 days ago',
      isRead: true,
      icon: <Info size={20} />,
      color: 'bg-blue-100 text-blue-600',
      link: '/student/profile'
    },
    {
      id: 6,
      type: 'System',
      title: 'Profile Completion Reminder',
      desc: 'Add your latest projects to your profile to improve your AI match score with top companies.',
      time: '3 days ago',
      isRead: true,
      icon: <UserCircle size={20} />,
      color: 'bg-slate-100 text-slate-600',
      link: '/student/profile'
    }
  ]);

  const tabs = ['All', 'Unread', 'Applications', 'Interviews', 'Assessments', 'System'];

  const filteredNotifications = notifications.filter(n => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Unread') return !n.isRead;
    return n.type === activeTab.slice(0, -1) || n.type === activeTab; // Handle plural/singular
  });

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: true } : n));
    toast.success('Marked as read');
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
    toast.success('Notification deleted');
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
    toast.success('All notifications marked as read');
  };

  const clearAll = () => {
    setNotifications([]);
    toast.success('All notifications cleared');
  };

  return (
    <div className="flex min-h-screen bg-slate-50 overflow-hidden">
      {isRecruiter ? <RecruiterSidebar /> : <Sidebar />}
      
      <main className="flex-1 ml-64 flex flex-col h-full relative">
        <TopBar userName={isRecruiter ? "Sarah" : "Sheetanshu"} companyName={isRecruiter ? "Google" : ""} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="notifications-container">
            
            <div className="notifications-header">
              <h1 className="notifications-title">Notifications</h1>
              <div className="notifications-actions">
                <button className="btn-ghost-sm" onClick={markAllAsRead}>Mark all as read</button>
                <button className="btn-ghost-sm text-rose-500 hover:bg-rose-50" onClick={clearAll}>Clear all</button>
              </div>
            </div>

            <div className="notifications-tabs">
              {tabs.map(tab => (
                <div 
                  key={tab} 
                  className={`notifications-tab ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </div>
              ))}
            </div>

            <AnimatePresence mode="popLayout">
              {filteredNotifications.length > 0 ? (
                <div className="notifications-list">
                  {filteredNotifications.map((n) => (
                    <motion.div 
                      layout
                      key={n.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className={`notification-item ${!n.isRead ? 'unread' : ''}`}
                      onClick={() => navigate(n.link)}
                    >
                      <div className={`notification-icon-box ${n.color}`}>
                        {n.icon}
                      </div>
                      
                      <div className="notification-content">
                        <div className="notification-top">
                          <h3 className="notification-title">{n.title}</h3>
                          {!n.isRead && <div className="unread-dot" />}
                        </div>
                        <p className="notification-desc">{n.desc}</p>
                        <div className="notification-meta">
                          <span className="flex items-center gap-1"><Clock size={12} /> {n.time}</span>
                          <span>•</span>
                          <span>{n.type}</span>
                        </div>
                      </div>

                      <div className="notification-item-actions" onClick={(e) => e.stopPropagation()}>
                        {!n.isRead && (
                          <button 
                            className="action-btn" 
                            title="Mark as read"
                            onClick={() => markAsRead(n.id)}
                          >
                            <Check size={16} />
                          </button>
                        )}
                        <button 
                          className="action-btn delete" 
                          title="Delete"
                          onClick={() => deleteNotification(n.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="notifications-empty"
                >
                  <div className="empty-icon">
                    <Bell size={40} />
                  </div>
                  <h3 className="empty-title">You're all caught up!</h3>
                  <p className="empty-desc">No new notifications in this category.</p>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </main>
    </div>
  );
};

export default NotificationsPage;
