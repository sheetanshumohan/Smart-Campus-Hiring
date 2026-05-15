import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RecruiterSidebar from '../../components/dashboard/RecruiterSidebar';
import TopBar from '../../components/dashboard/TopBar';
import { 
  ChevronLeft, 
  ChevronRight, 
  Video, 
  MapPin, 
  Phone, 
  Calendar, 
  Clock, 
  Plus, 
  User, 
  X,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Users,
  Search,
  MoreVertical,
  Trash2,
  Edit,
  Mail,
  Link as LinkIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const interviews = [
  { id: 1, date: '2026-05-15', time: '10:30 AM', candidate: 'Ananya Sharma', job: 'Frontend Developer', round: 'Technical Round', type: 'Video', status: 'Confirmed', roomId: 'room-101' },
  { id: 2, date: '2026-05-15', time: '01:00 PM', candidate: 'Rohan Gupta', job: 'SDE Intern', round: 'HR Round', type: 'In-Person', status: 'Pending', location: 'Meeting Room A' },
  { id: 3, date: '2026-05-16', time: '04:00 PM', candidate: 'Sneha Reddy', job: 'Product Designer', round: 'System Design', type: 'Video', status: 'Confirmed', roomId: 'room-102' },
  { id: 4, date: '2026-05-12', time: '11:00 AM', candidate: 'Vikram Malhotra', job: 'Senior Backend Engineer', round: 'Final Round', type: 'Telephonic', status: 'Past' },
];

const teamMembers = [
  { id: 1, name: 'Sarah Chen', role: 'Engineering Manager' },
  { id: 2, name: 'Michael Ross', role: 'Senior SDE' },
  { id: 3, name: 'Jessica Pearson', role: 'HR Director' },
  { id: 4, name: 'Harvey Specter', role: 'Product Lead' },
];

const InterviewSchedule = () => {
  const navigate = useNavigate();
  const [view, setView] = useState('Month');
  const [selectedDate, setSelectedDate] = useState('2026-05-15');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    candidate: 'Ananya Iyer',
    job: 'Senior Software Engineer',
    date: '2026-05-15',
    time: '14:00',
    duration: '60 min',
    type: 'Video Call',
    round: 'Technical Round',
    interviewers: [1, 2],
    link: 'https://meet.google.com/abc-defg-hij',
    location: '',
    notes: 'Candidate has strong React skills. Focus on System Design aspects.'
  });

  const calendarDays = Array.from({ length: 31 }, (_, i) => i + 1);
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const handleJoinClick = (roomId) => {
    navigate(`/recruiter/coding-interview/${roomId || 'default-room'}`);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-body overflow-x-hidden">
      <RecruiterSidebar />
      
      <main className="flex-1 ml-64 min-h-screen flex flex-col">
        <TopBar userName="Sarah" companyName="Google" />
        
        <div className="p-8 space-y-8 flex-1 max-w-[1600px] mx-auto w-full">
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-black text-primary">Interview Schedule</h1>
              <p className="text-sm text-slate-400">Manage and organize your candidate interview pipeline</p>
            </div>
            <button 
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 px-6 py-3 bg-emerald-500 text-white font-bold rounded-2xl hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-100"
            >
              <Plus size={20} /> Schedule New Interview
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT: CALENDAR PANEL */}
            <div className="lg:col-span-7 bg-white rounded-[40px] p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <h3 className="text-xl font-bold text-primary">May 2026</h3>
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-slate-50 rounded-xl transition-all text-slate-400"><ChevronLeft size={20} /></button>
                    <button className="p-2 hover:bg-slate-50 rounded-xl transition-all text-slate-400"><ChevronRight size={20} /></button>
                  </div>
                </div>
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  {['Month', 'Week', 'Day'].map(v => (
                    <button 
                      key={v}
                      onClick={() => setView(v)}
                      className={`px-4 py-2 rounded-lg text-xs font-black transition-all ${view === v ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-primary'}`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-7 gap-px bg-slate-100 rounded-2xl overflow-hidden border border-slate-100">
                {weekdays.map(day => (
                  <div key={day} className="bg-white p-4 text-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{day}</span>
                  </div>
                ))}
                
                {/* Empty slots for May 2026 start (Friday) */}
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={`empty-${i}`} className="bg-slate-50/50 min-h-[120px]" />
                ))}

                {calendarDays.map(day => {
                  const dateStr = `2026-05-${day.toString().padStart(2, '0')}`;
                  const hasInterviews = interviews.filter(i => i.date === dateStr);
                  
                  return (
                    <div 
                      key={day} 
                      onClick={() => setSelectedDate(dateStr)}
                      className={`bg-white p-2 min-h-[120px] transition-all cursor-pointer border border-slate-50 group hover:bg-slate-50/50 ${selectedDate === dateStr ? 'ring-2 ring-inset ring-emerald-500' : ''}`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className={`text-xs font-bold ${day === 15 ? 'w-6 h-6 bg-emerald-500 text-white flex items-center justify-center rounded-full' : 'text-primary'}`}>{day}</span>
                      </div>
                      <div className="mt-1 space-y-1">
                        {hasInterviews.map(i => (
                          <div key={i.id} className={`px-1.5 py-0.5 rounded-md text-[8px] font-black truncate flex items-center gap-1 ${
                            i.type === 'Video' ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' : 
                            i.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                            i.status === 'Pending' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                            'bg-slate-50 text-slate-400 border border-slate-100'
                          }`}>
                            <div className={`w-1 h-1 rounded-full ${
                              i.status === 'Confirmed' ? 'bg-emerald-500' : 
                              i.status === 'Pending' ? 'bg-amber-500' : 
                              i.type === 'Video' ? 'bg-indigo-500' : 'bg-slate-400'
                            }`} />
                            {i.time} - {i.candidate.split(' ')[0]}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex items-center gap-6">
                {[
                  { label: 'Confirmed', color: 'bg-emerald-500' },
                  { label: 'Pending', color: 'bg-amber-500' },
                  { label: 'Video Call', color: 'bg-indigo-500' },
                  { label: 'Past', color: 'bg-slate-400' },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${item.color}`} />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: FORM / LIST PANEL */}
            <div className="lg:col-span-5 space-y-8">
              
              <AnimatePresence mode="wait">
                {showForm ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="bg-white rounded-[40px] p-8 border border-slate-200 shadow-2xl shadow-emerald-500/5 space-y-6"
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                      <div>
                        <h3 className="text-xl font-bold text-primary">Schedule Interview</h3>
                        <p className="text-xs text-slate-400">Set up a new session with the candidate</p>
                      </div>
                      <button onClick={() => setShowForm(false)} className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 transition-all"><X size={20} /></button>
                    </div>

                    <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Candidate</label>
                          <input type="text" value={formData.candidate} className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-emerald-500 font-bold text-primary text-sm transition-all" />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Job Role</label>
                          <input type="text" value={formData.job} className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-emerald-500 font-bold text-primary text-sm transition-all" />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</label>
                          <input type="date" value={formData.date} className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-emerald-500 font-bold text-primary text-sm transition-all" />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Time</label>
                          <input type="time" value={formData.time} className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-emerald-500 font-bold text-primary text-sm transition-all" />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Duration</label>
                        <div className="flex flex-wrap gap-2">
                          {['30 min', '45 min', '60 min', '90 min'].map(d => (
                            <button 
                              key={d} 
                              onClick={() => setFormData({...formData, duration: d})}
                              className={`px-4 py-2 rounded-xl text-[10px] font-bold transition-all ${formData.duration === d ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200' : 'bg-slate-50 text-slate-500 border border-slate-100 hover:border-slate-200'}`}
                            >
                              {d}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Interview Type</label>
                        <div className="grid grid-cols-3 gap-3">
                          {[
                            { label: 'Video Call', icon: <Video size={14} /> },
                            { label: 'In-Person', icon: <MapPin size={14} /> },
                            { label: 'Telephonic', icon: <Phone size={14} /> },
                          ].map(t => (
                            <button 
                              key={t.label} 
                              onClick={() => setFormData({...formData, type: t.label})}
                              className={`flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all ${formData.type === t.label ? 'bg-indigo-50 border-indigo-500 text-indigo-600' : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'}`}
                            >
                              {t.icon}
                              <span className="text-[10px] font-bold">{t.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Round</label>
                        <select 
                          value={formData.round}
                          onChange={(e) => setFormData({...formData, round: e.target.value})}
                          className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-emerald-500 font-bold text-primary text-sm transition-all appearance-none"
                        >
                          <option>HR Round</option>
                          <option>Technical Round</option>
                          <option>System Design</option>
                          <option>Final Round</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Interviewer(s)</label>
                        <div className="grid grid-cols-2 gap-2">
                          {teamMembers.map(m => (
                            <button 
                              key={m.id}
                              onClick={() => {
                                const newInterviewers = formData.interviewers.includes(m.id) 
                                  ? formData.interviewers.filter(id => id !== m.id)
                                  : [...formData.interviewers, m.id];
                                setFormData({...formData, interviewers: newInterviewers});
                              }}
                              className={`flex items-center gap-2 p-2 rounded-xl border text-left transition-all ${formData.interviewers.includes(m.id) ? 'bg-emerald-50 border-emerald-500 text-emerald-600' : 'bg-slate-50 border-slate-100 text-slate-500'}`}
                            >
                              <div className="w-6 h-6 rounded-lg bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500">{m.name.charAt(0)}</div>
                              <div className="flex-1 min-w-0">
                                <p className="text-[10px] font-bold truncate">{m.name}</p>
                                <p className="text-[8px] opacity-60 truncate">{m.role}</p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          {formData.type === 'In-Person' ? 'Location' : 'Meeting Link'}
                        </label>
                        <div className="relative">
                          {formData.type === 'In-Person' ? <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" /> : <LinkIcon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />}
                          <input 
                            type="text" 
                            placeholder={formData.type === 'In-Person' ? 'e.g. Conference Room B' : 'e.g. meet.google.com/xyz'}
                            className="w-full pl-12 pr-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-emerald-500 font-bold text-primary text-sm transition-all" 
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Notes for Interviewer</label>
                        <textarea 
                          value={formData.notes}
                          onChange={(e) => setFormData({...formData, notes: e.target.value})}
                          placeholder="Key areas to focus on..."
                          className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-emerald-500 font-medium text-slate-600 text-sm transition-all min-h-[80px] resize-none"
                        />
                      </div>

                      <div className="pt-4 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-primary">Send Invite to Candidate</span>
                          <button className="w-10 h-6 bg-emerald-500 rounded-full relative">
                            <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                          </button>
                        </div>
                        <button className="w-full py-4 bg-emerald-500 text-white font-bold rounded-2xl hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-100">
                          Confirm & Schedule
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-slate-900 rounded-[40px] p-8 text-white space-y-6 relative overflow-hidden"
                  >
                    <div className="relative z-10">
                      <h4 className="text-lg font-bold mb-1">Interviews for {new Date(selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</h4>
                      <p className="text-sm text-slate-400">Review and join today's sessions</p>
                    </div>
                    
                    <div className="space-y-4 relative z-10 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                      {interviews.filter(i => i.date === selectedDate).map(interview => (
                        <div key={interview.id} className="p-5 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md group hover:bg-white/10 transition-all">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">{interview.time}</span>
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${interview.status === 'Confirmed' ? 'bg-emerald-500/20 text-emerald-400' : interview.status === 'Past' ? 'bg-slate-500/20 text-slate-400' : 'bg-amber-500/20 text-amber-400'}`}>
                              {interview.status}
                            </span>
                          </div>
                          <h5 className="font-bold text-sm mb-1">{interview.candidate}</h5>
                          <p className="text-[10px] text-slate-400 mb-4">{interview.job} • {interview.round}</p>
                          {interview.status === 'Confirmed' && interview.type === 'Video' ? (
                            <button 
                              onClick={() => handleJoinClick(interview.roomId)}
                              className="w-full flex items-center justify-center gap-2 py-2.5 bg-emerald-500 text-white text-xs font-bold rounded-xl hover:bg-emerald-600 transition-all"
                            >
                              <Video size={14} /> Join Call
                            </button>
                          ) : (
                            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-300">
                              {interview.type === 'Video' ? <Video size={12} className="text-indigo-400" /> : interview.type === 'Telephonic' ? <Phone size={12} className="text-emerald-400" /> : <MapPin size={12} className="text-amber-400" />} 
                              {interview.type === 'In-Person' ? interview.location : interview.type}
                            </div>
                          )}
                        </div>
                      ))}
                      {interviews.filter(i => i.date === selectedDate).length === 0 && (
                        <div className="py-12 text-center space-y-3 opacity-30">
                          <Calendar size={48} className="mx-auto" />
                          <p className="text-sm font-medium">No interviews scheduled</p>
                        </div>
                      )}
                    </div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-500/10 rounded-full -translate-x-1/2 translate-y-1/2 blur-3xl" />
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

          {/* UPCOMING INTERVIEWS TABLE */}
          <div className="bg-white rounded-[40px] p-8 border border-slate-200 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-primary">Full Upcoming Schedule</h3>
              <div className="flex gap-4">
                <div className="relative">
                  <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="text" placeholder="Search schedule..." className="pl-12 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold focus:outline-none focus:border-emerald-500" />
                </div>
                <button className="px-4 py-2 bg-slate-50 text-slate-500 text-xs font-bold rounded-xl border border-slate-100 hover:bg-slate-100 transition-all">Export PDF</button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left border-b border-slate-100">
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date & Time</th>
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Candidate</th>
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Job Role</th>
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Round</th>
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Type</th>
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {interviews.map((item, i) => (
                    <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
                      <td className="py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-primary group-hover:bg-white transition-colors">
                            <Clock size={18} />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-primary">{item.time}</p>
                            <p className="text-[10px] text-slate-400 font-medium">{new Date(item.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-5">
                        <p className="text-sm font-bold text-primary">{item.candidate}</p>
                        <p className="text-[10px] text-slate-400 font-medium">Google Recruitment</p>
                      </td>
                      <td className="py-5">
                        <p className="text-xs text-slate-500 font-medium">{item.job}</p>
                      </td>
                      <td className="py-5">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-1 rounded-md border border-slate-100">{item.round}</span>
                      </td>
                      <td className="py-5">
                        <div className="flex items-center gap-2">
                          {item.type === 'Video' ? <Video size={14} className="text-indigo-500" /> : item.type === 'Telephonic' ? <Phone size={14} className="text-emerald-500" /> : <MapPin size={14} className="text-amber-500" />}
                          <span className="text-xs font-bold text-slate-700">{item.type}</span>
                        </div>
                      </td>
                      <td className="py-5">
                        <span className={`px-2 py-1 rounded-full text-[9px] font-black uppercase tracking-wider ${
                          item.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-600' : 
                          item.status === 'Pending' ? 'bg-amber-50 text-amber-600' : 'bg-slate-100 text-slate-400'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="py-5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {item.status === 'Confirmed' && item.type === 'Video' && (
                            <button 
                              onClick={() => handleJoinClick(item.roomId)}
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-emerald-500 hover:text-white transition-all"
                            >
                              Join Call
                            </button>
                          )}
                          <button className="p-2 text-slate-400 hover:text-emerald-500 transition-all" title="Reschedule"><Edit size={16} /></button>
                          <button className="p-2 text-slate-400 hover:text-rose-500 transition-all" title="Cancel"><Trash2 size={16} /></button>
                          <button className="p-2 text-slate-400 hover:text-primary transition-all"><MoreVertical size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default InterviewSchedule;
