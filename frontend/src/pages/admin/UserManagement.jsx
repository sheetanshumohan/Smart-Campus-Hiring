import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/dashboard/AdminSidebar';
import TopBar from '../../components/dashboard/TopBar';
import { 
  Users, 
  UserPlus, 
  Download, 
  Search, 
  Filter, 
  Calendar as CalendarIcon, 
  MoreVertical, 
  LayoutGrid, 
  List, 
  CheckCircle2, 
  ShieldCheck, 
  GraduationCap, 
  Building2, 
  Mail, 
  Phone, 
  Clock, 
  Eye, 
  Edit3, 
  UserX, 
  Trash2, 
  X, 
  ArrowRight,
  ShieldAlert,
  ChevronDown,
  ExternalLink,
  History,
  Lock,
  Activity,
  AlertCircle
} from 'lucide-react';
import toast from 'react-hot-toast';
import './UserManagement.css';

const MOCK_USERS = [
  {
    id: 'USR001',
    name: 'Sarah Johnson',
    email: 'sarah.j@university.edu',
    role: 'Student',
    status: 'Active',
    verified: true,
    joined: 'May 1, 2026',
    lastActive: '2 hours ago',
    college: 'IIT Delhi',
    branch: 'Computer Science',
    cgpa: '9.2',
    avatar: 'SJ'
  },
  {
    id: 'USR002',
    name: 'Michael Chen',
    email: 'm.chen@google.com',
    role: 'Recruiter',
    status: 'Active',
    verified: true,
    joined: 'April 28, 2026',
    lastActive: '5 mins ago',
    company: 'Google',
    designation: 'Senior Technical Recruiter',
    avatar: 'MC'
  },
  {
    id: 'USR003',
    name: 'Arjun Verma',
    email: 'arjun@campus.edu',
    role: 'Admin',
    status: 'Active',
    verified: true,
    joined: 'Jan 15, 2026',
    lastActive: 'Now',
    adminRole: 'Super Admin',
    avatar: 'AV'
  },
  {
    id: 'USR004',
    name: 'Priya Sharma',
    email: 'priya.s@university.edu',
    role: 'Student',
    status: 'Suspended',
    verified: true,
    joined: 'May 3, 2026',
    lastActive: '2 days ago',
    college: 'IIT Delhi',
    branch: 'Electrical Engineering',
    cgpa: '8.5',
    avatar: 'PS'
  },
  {
    id: 'USR005',
    name: 'David Wilson',
    email: 'david.w@startup.io',
    role: 'Recruiter',
    status: 'Pending',
    verified: false,
    joined: 'May 14, 2026',
    lastActive: 'Never logged in',
    company: 'TechFlow',
    avatar: 'DW'
  }
];

const UserManagement = () => {
  const [view, setView] = useState('table');
  const [activeTab, setActiveTab] = useState('All');
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [drawerTab, setDrawerTab] = useState('Overview');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newUserRole, setNewUserRole] = useState('Student');

  // Filter Logic
  const filteredUsers = MOCK_USERS.filter(user => {
    const matchesTab = activeTab === 'All' || user.role === activeTab || (activeTab === 'Suspended' && user.status === 'Suspended');
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleSelectUser = (id) => {
    setSelectedUsers(prev => 
      prev.includes(id) ? prev.filter(uid => uid !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedUsers.length === filteredUsers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(filteredUsers.map(u => u.id));
    }
  };

  const openUserDrawer = (user) => {
    setSelectedUser(user);
    setIsDrawerOpen(true);
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'Student': return <GraduationCap size={14} />;
      case 'Recruiter': return <Building2 size={14} />;
      case 'Admin': return <ShieldCheck size={14} />;
      default: return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      
      <main className="flex-1 ml-64 flex flex-col h-full">
        <TopBar userName="Admin Panel" companyName="IIT Delhi" />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="um-container">
            {/* Page Header */}
            <header className="um-header">
              <div className="um-header-left">
                <h1>User Management</h1>
                <p>Manage all platform users across roles</p>
              </div>
              <div className="um-header-actions">
                <button className="btn-reset">
                  <Download size={18} style={{ marginRight: '8px' }} /> Export CSV
                </button>
                <button className="btn-save" onClick={() => setIsAddModalOpen(true)}>
                  <UserPlus size={18} style={{ marginRight: '8px' }} /> Add User
                </button>
              </div>
            </header>

            {/* Stats Row */}
            <div className="um-stats-grid">
              {[
                { label: 'Total Users', value: '1,842' },
                { label: 'Students', value: '1,243' },
                { label: 'Recruiters', value: '186' },
                { label: 'Admins', value: '8' },
                { label: 'Suspended', value: '12' }
              ].map(stat => (
                <div key={stat.label} className="um-stat-card">
                  <span className="um-stat-label">{stat.label}</span>
                  <span className="um-stat-value">{stat.value}</span>
                </div>
              ))}
            </div>

            {/* Role Tabs */}
            <div className="um-tabs">
              {['All', 'Students', 'Recruiters', 'Admins', 'Suspended'].map(tab => (
                <div 
                  key={tab} 
                  className={`um-tab ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab} 
                  <span className="tab-badge">
                    {tab === 'All' ? '1842' : tab === 'Students' ? '1243' : tab === 'Recruiters' ? '186' : tab === 'Admins' ? '8' : '12'}
                  </span>
                </div>
              ))}
            </div>

            {/* Filters Row */}
            <div className="um-filters-row">
              <div className="um-filters-left">
                <div className="um-search">
                  <Search size={18} className="um-search-icon" />
                  <input 
                    type="text" 
                    placeholder="Search by name, email, or ID..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <select className="filter-select">
                  <option>All Status</option>
                  <option>Active</option>
                  <option>Inactive</option>
                  <option>Suspended</option>
                  <option>Pending</option>
                </select>
              </div>
              <div className="um-filters-right">
                <button className="filter-select flex items-center gap-2">
                  <CalendarIcon size={16} /> Date Joined
                </button>
                <div className="flex bg-white rounded-xl border border-slate-200 p-1">
                  <button 
                    className={`p-2 rounded-lg transition-all ${view === 'table' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400'}`}
                    onClick={() => setView('table')}
                  >
                    <List size={18} />
                  </button>
                  <button 
                    className={`p-2 rounded-lg transition-all ${view === 'card' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400'}`}
                    onClick={() => setView('card')}
                  >
                    <LayoutGrid size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Content Area */}
            {view === 'table' ? (
              <div className="um-table-container">
                <table className="um-table">
                  <thead>
                    <tr>
                      <th style={{ width: '40px' }}>
                        <input 
                          type="checkbox" 
                          checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                          onChange={handleSelectAll}
                        />
                      </th>
                      <th>User</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Joined Date</th>
                      <th>Last Active</th>
                      <th style={{ width: '100px' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map(user => (
                      <tr key={user.id} onClick={() => openUserDrawer(user)} style={{ cursor: 'pointer' }}>
                        <td onClick={(e) => e.stopPropagation()}>
                          <input 
                            type="checkbox" 
                            checked={selectedUsers.includes(user.id)} 
                            onChange={() => handleSelectUser(user.id)}
                          />
                        </td>
                        <td>
                          <div className="user-cell">
                            <div className="user-avatar">{user.avatar}</div>
                            <div>
                              <div className="user-info-name">
                                {user.name} 
                                {user.verified && <CheckCircle2 size={14} className="verified-badge" />}
                              </div>
                              <div className="user-info-email">{user.email}</div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className={`badge role-${user.role.toLowerCase()} flex items-center gap-1 w-fit`}>
                            {getRoleIcon(user.role)} {user.role}
                          </span>
                        </td>
                        <td>
                          <span className={`badge status-${user.status.toLowerCase()}`}>
                            {user.status}
                          </span>
                        </td>
                        <td>{user.joined}</td>
                        <td>{user.lastActive}</td>
                        <td onClick={(e) => e.stopPropagation()}>
                          <div className="flex gap-1">
                            <button className="action-btn"><Eye size={16} /></button>
                            <button className="action-btn"><Edit3 size={16} /></button>
                            <button className="action-btn"><MoreVertical size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredUsers.length === 0 && (
                  <div className="empty-state">
                    <div className="empty-icon"><Users size={32} /></div>
                    <h3>No users found</h3>
                    <p>Try adjusting your search or filters to find what you're looking for.</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="um-cards-grid">
                {filteredUsers.map(user => (
                  <div key={user.id} className="user-card" onClick={() => openUserDrawer(user)}>
                    <div className="user-avatar card-avatar">{user.avatar}</div>
                    <h3 className="user-info-name justify-center mb-1">{user.name}</h3>
                    <div className="flex justify-center mb-4">
                      <span className={`badge role-${user.role.toLowerCase()} flex items-center gap-1`}>
                        {getRoleIcon(user.role)} {user.role}
                      </span>
                    </div>
                    <div className="space-y-2 mb-6">
                      <p className="text-xs text-slate-400 flex items-center justify-center gap-2">
                        <Mail size={12} /> {user.email}
                      </p>
                      <p className="text-xs text-slate-400 flex items-center justify-center gap-2">
                        <Clock size={12} /> Joined {user.joined}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <span className={`badge status-${user.status.toLowerCase()}`}>{user.status}</span>
                      <button className="text-indigo-600 text-xs font-bold flex items-center gap-1">
                        View Profile <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bulk Bar */}
        {selectedUsers.length > 0 && (
          <div className="bulk-bar">
            <span className="bulk-count">{selectedUsers.length} users selected</span>
            <div className="bulk-actions">
              <button className="bulk-btn">Suspend Selected</button>
              <button className="bulk-btn">Activate Selected</button>
              <button className="bulk-btn bulk-btn-danger">Delete Selected</button>
              <button className="bulk-btn" onClick={() => setSelectedUsers([])}>Cancel</button>
            </div>
          </div>
        )}

        {/* User Detail Drawer */}
        {isDrawerOpen && (
          <>
            <div className="drawer-overlay" onClick={() => setIsDrawerOpen(false)}></div>
            <div className="drawer">
              <div className="drawer-header">
                <div className="drawer-user-info">
                  <div className="user-avatar" style={{ width: '48px', height: '48px', fontSize: '18px' }}>
                    {selectedUser?.avatar}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{selectedUser?.name}</h3>
                    <div className="flex gap-2 mt-1">
                      <span className={`badge role-${selectedUser?.role.toLowerCase()} text-[10px]`}>{selectedUser?.role}</span>
                      <span className={`badge status-${selectedUser?.status.toLowerCase()} text-[10px]`}>{selectedUser?.status}</span>
                    </div>
                  </div>
                </div>
                <button className="action-btn" onClick={() => setIsDrawerOpen(false)}><X size={20} /></button>
              </div>

              <div className="drawer-tabs">
                {['Overview', 'Activity Log', 'Security', 'Danger Zone'].map(tab => (
                  <div 
                    key={tab} 
                    className={`drawer-tab ${drawerTab === tab ? 'active' : ''}`}
                    onClick={() => setDrawerTab(tab)}
                  >
                    {tab}
                  </div>
                ))}
              </div>

              <div className="drawer-content custom-scrollbar">
                {drawerTab === 'Overview' && (
                  <div className="space-y-8">
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Personal Information</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="info-item">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Full Name</label>
                          <p className="text-sm font-semibold text-slate-700">{selectedUser?.name}</p>
                        </div>
                        <div className="info-item">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Email</label>
                          <p className="text-sm font-semibold text-slate-700">{selectedUser?.email}</p>
                        </div>
                        <div className="info-item">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Phone</label>
                          <p className="text-sm font-semibold text-slate-700">+91 98765 43210</p>
                        </div>
                        <div className="info-item">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Joined Date</label>
                          <p className="text-sm font-semibold text-slate-700">{selectedUser?.joined}</p>
                        </div>
                      </div>
                    </div>

                    {selectedUser?.role === 'Student' && (
                      <div>
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Academic Information</h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="info-item">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">College</label>
                            <p className="text-sm font-semibold text-slate-700">{selectedUser?.college}</p>
                          </div>
                          <div className="info-item">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Branch</label>
                            <p className="text-sm font-semibold text-slate-700">{selectedUser?.branch}</p>
                          </div>
                          <div className="info-item">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">CGPA</label>
                            <p className="text-sm font-semibold text-slate-700">{selectedUser?.cgpa}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex gap-3 pt-6 border-t border-slate-100">
                      <button className="flex-1 btn-save py-2 text-xs">Edit User</button>
                      <button className="flex-1 btn-reset py-2 text-xs">Reset Password</button>
                      <button className="flex-1 btn-reset py-2 text-xs text-amber-600 hover:text-amber-700">Impersonate</button>
                    </div>
                  </div>
                )}

                {drawerTab === 'Activity Log' && (
                  <div className="timeline">
                    {[
                      { event: 'Logged in from Chrome, Jaipur', time: 'May 14, 10:22 AM' },
                      { event: 'Applied to Infosys Software Engineer', time: 'May 12' },
                      { event: 'Completed Wipro Assessment', time: 'May 10' },
                      { event: 'Profile updated', time: 'May 8' },
                      { event: 'Account created', time: 'May 1' }
                    ].map((item, i) => (
                      <div key={i} className="timeline-item">
                        <div className="timeline-dot"></div>
                        <div className="timeline-content">{item.event}</div>
                        <div className="timeline-time">{item.time}</div>
                      </div>
                    ))}
                    <button className="w-full py-2 text-xs font-bold text-indigo-600 hover:bg-indigo-50 rounded-lg mt-4">Load More Activity</button>
                  </div>
                )}

                {drawerTab === 'Security' && (
                  <div className="space-y-6">
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                      <div className="flex justify-between items-center mb-4">
                        <h4 className="text-xs font-bold text-slate-900">Security Flags</h4>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Email Verified</span>
                          <span className="text-emerald-600 font-bold flex items-center gap-1"><CheckCircle2 size={14} /> Yes</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">2FA Enabled</span>
                          <span className="badge status-inactive">No</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-slate-900">Active Sessions</h4>
                      {[
                        { device: 'Windows PC • Jaipur, IN', active: 'Now' },
                        { device: 'iPhone 13 • Delhi, IN', active: '2 days ago' }
                      ].map((session, i) => (
                        <div key={i} className="flex justify-between items-center p-3 border border-slate-100 rounded-xl">
                          <div>
                            <p className="text-xs font-bold text-slate-700">{session.device}</p>
                            <p className="text-[10px] text-slate-400">Last active: {session.active}</p>
                          </div>
                          <button className="text-[10px] font-bold text-rose-500 hover:underline">Terminate</button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {drawerTab === 'Danger Zone' && (
                  <div className="space-y-6">
                    <div className="p-6 bg-rose-50 rounded-2xl border border-rose-100">
                      <h4 className="text-sm font-bold text-rose-900 mb-2">Suspend Account</h4>
                      <p className="text-xs text-rose-700/70 mb-4">Temporarily disable access to this account. You can specify a reason and duration.</p>
                      
                      <div className="form-group mb-4">
                        <label className="text-rose-900">Suspension Reason</label>
                        <select className="filter-select w-full mt-1 border-rose-200 bg-white">
                          <option>Select a reason...</option>
                          <option>Suspicious Activity</option>
                          <option>Policy Violation</option>
                          <option>Spam</option>
                        </select>
                      </div>
                      
                      <button className="w-full py-2 bg-rose-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-rose-200">Suspend Account</button>
                    </div>

                    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
                      <h4 className="text-sm font-bold text-slate-900 mb-2">Delete Account</h4>
                      <p className="text-xs text-slate-500 mb-4">Permanently delete this account and all associated data. This action is irreversible.</p>
                      <button className="w-full py-2 border border-rose-200 text-rose-600 rounded-xl font-bold text-sm hover:bg-rose-50">Delete Permanently</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* Add User Modal */}
        {isAddModalOpen && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-900">Add New User</h2>
                <button onClick={() => setIsAddModalOpen(false)} className="action-btn"><X size={20} /></button>
              </div>

              <div className="role-cards mb-6">
                {[
                  { id: 'Student', icon: '🎓', label: 'Student' },
                  { id: 'Recruiter', icon: '🏢', label: 'Recruiter' },
                  { id: 'Admin', icon: '🛡️', label: 'Admin' }
                ].map(role => (
                  <div 
                    key={role.id} 
                    className={`role-card ${newUserRole === role.id ? 'active' : ''}`}
                    onClick={() => setNewUserRole(role.id)}
                  >
                    <span>{role.icon}</span>
                    <p>{role.label}</p>
                  </div>
                ))}
              </div>

              <form className="space-y-4" onSubmit={(e) => {
                e.preventDefault();
                toast.success('User created successfully!');
                setIsAddModalOpen(false);
              }}>
                <div className="form-grid">
                  <div className="form-group">
                    <label>First Name</label>
                    <input type="text" placeholder="John" required />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input type="text" placeholder="Doe" required />
                  </div>
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="john.doe@example.com" required />
                </div>

                {newUserRole === 'Student' && (
                  <div className="form-grid">
                    <div className="form-group">
                      <label>College</label>
                      <select required>
                        <option>IIT Delhi</option>
                        <option>IIT Bombay</option>
                        <option>BITS Pilani</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Branch</label>
                      <input type="text" placeholder="Computer Science" required />
                    </div>
                  </div>
                )}

                {newUserRole === 'Admin' && (
                  <div className="form-group">
                    <label>Admin Role</label>
                    <select required>
                      <option>TPO</option>
                      <option>Moderator</option>
                      <option>Super Admin</option>
                    </select>
                  </div>
                )}

                <div className="pt-6 border-t border-slate-100 flex gap-4">
                  <button type="button" className="flex-1 btn-reset" onClick={() => setIsAddModalOpen(false)}>Cancel</button>
                  <button type="submit" className="flex-1 btn-save">Create User</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default UserManagement;
