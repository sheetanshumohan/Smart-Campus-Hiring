import React, { useState } from 'react';
import AdminSidebar from '../../components/dashboard/AdminSidebar';
import TopBar from '../../components/dashboard/TopBar';
import { 
  ShieldCheck, 
  Plus, 
  ChevronDown, 
  ChevronUp, 
  Edit3, 
  Trash2, 
  Check,
  X,
  Lock,
  ArrowLeft
} from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import './RolesPermissions.css';

const MOCK_ROLES = [
  {
    id: 'R01',
    name: 'Super Admin',
    usersCount: 2,
    permissions: ['All access'],
    allPerms: true
  },
  {
    id: 'R02',
    name: 'TPO (Training & Placement Officer)',
    usersCount: 4,
    permissions: ['Manage Students', 'Manage Jobs', 'Manage Events', 'View Analytics'],
    allPerms: false
  },
  {
    id: 'R03',
    name: 'Moderator',
    usersCount: 2,
    permissions: ['View Analytics', 'Manage Students'],
    allPerms: false
  }
];

const PERMISSIONS_GROUPS = [
  {
    title: 'User Management',
    perms: ['View Users', 'Edit Users', 'Delete Users', 'Suspend Users', 'Manage Admins']
  },
  {
    title: 'Content Management',
    perms: ['Manage Students', 'Manage Recruiters', 'Manage Jobs', 'Manage Events']
  },
  {
    title: 'System & AI',
    perms: ['AI Settings', 'System Settings', 'View Logs', 'Export Data']
  },
  {
    title: 'Analytics',
    perms: ['View Analytics', 'Download Reports', 'Company Insights']
  }
];

const RolesPermissions = () => {
  const [expandedRole, setExpandedRole] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const toggleExpand = (roleId) => {
    setExpandedRole(expandedRole === roleId ? null : roleId);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      
      <main className="flex-1 ml-64 flex flex-col h-full">
        <TopBar userName="Admin Panel" companyName="IIT Delhi" />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="rp-container">
            {/* Header */}
            <div className="rp-header">
              <div>
                <Link to="/admin/user-management" className="text-indigo-600 text-sm font-bold flex items-center gap-1 mb-2">
                  <ArrowLeft size={16} /> Back to User Management
                </Link>
                <h1>Admin Roles & Permissions</h1>
                <p>Define granular access levels for administrative staff</p>
              </div>
              <button className="btn-save" onClick={() => setIsCreateModalOpen(true)}>
                <Plus size={18} style={{ marginRight: '8px' }} /> Create Role
              </button>
            </div>

            {/* Roles Table */}
            <div className="roles-table-container">
              <table className="roles-table">
                <thead>
                  <tr>
                    <th style={{ width: '40px' }}></th>
                    <th>Role Name</th>
                    <th>Users</th>
                    <th>Permissions Preview</th>
                    <th style={{ width: '120px' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_ROLES.map(role => (
                    <React.Fragment key={role.id}>
                      <tr onClick={() => toggleExpand(role.id)} style={{ cursor: 'pointer' }}>
                        <td>
                          {expandedRole === role.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                        </td>
                        <td>
                          <div className="flex items-center gap-2">
                            <ShieldCheck size={18} className="text-indigo-600" />
                            <span className="role-name">{role.name}</span>
                          </div>
                        </td>
                        <td>
                          <span className="text-sm font-bold text-slate-600">{role.usersCount} users</span>
                        </td>
                        <td>
                          <div className="permissions-preview">
                            {role.allPerms ? (
                              <span className="perm-chip" style={{ background: '#eef2ff', color: '#4f46e5' }}>Full Access</span>
                            ) : (
                              role.permissions.slice(0, 3).map(p => (
                                <span key={p} className="perm-chip">{p}</span>
                              ))
                            )}
                            {!role.allPerms && role.permissions.length > 3 && (
                              <span className="perm-chip">+{role.permissions.length - 3} more</span>
                            )}
                          </div>
                        </td>
                        <td>
                          <div className="role-actions">
                            <button className="btn-icon"><Edit3 size={18} /></button>
                            <button className="btn-icon"><Trash2 size={18} /></button>
                          </div>
                        </td>
                      </tr>
                      {expandedRole === role.id && (
                        <tr className="expand-row">
                          <td colSpan="5">
                            <div className="expand-content">
                              <div className="permissions-grid">
                                {PERMISSIONS_GROUPS.map(group => (
                                  <div key={group.title} className="perm-group">
                                    <h4>{group.title}</h4>
                                    {group.perms.map(perm => (
                                      <div key={perm} className="perm-item">
                                        <input 
                                          type="checkbox" 
                                          className="perm-checkbox" 
                                          checked={role.allPerms || role.permissions.includes(perm)}
                                          readOnly
                                        />
                                        <span className="perm-label">{perm}</span>
                                      </div>
                                    ))}
                                  </div>
                                ))}
                              </div>
                              <div className="flex justify-end gap-4 mt-8 pt-8 border-t border-slate-100">
                                <button className="btn-reset">Cancel Changes</button>
                                <button className="btn-save" onClick={() => toast.success('Permissions updated')}>Save Permissions</button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Create Role Modal (Simplified) */}
        {isCreateModalOpen && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-900">Create New Role</h2>
                <button onClick={() => setIsCreateModalOpen(false)} className="action-btn"><X size={20} /></button>
              </div>
              <div className="form-group">
                <label>Role Name</label>
                <input type="text" placeholder="e.g. Regional Moderator" />
              </div>
              <div className="form-group">
                <label>Clone Permissions From (Optional)</label>
                <select className="w-full p-3 border rounded-xl">
                  <option>None</option>
                  {MOCK_ROLES.map(r => <option key={r.id}>{r.name}</option>)}
                </select>
              </div>
              <div className="flex gap-4 mt-8">
                <button className="flex-1 btn-reset" onClick={() => setIsCreateModalOpen(false)}>Cancel</button>
                <button className="flex-1 btn-save" onClick={() => {
                  toast.success('Role created!');
                  setIsCreateModalOpen(false);
                }}>Create Role</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default RolesPermissions;
