import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/dashboard/AdminSidebar';
import TopBar from '../../components/dashboard/TopBar';
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Calendar as CalendarIcon, 
  Grid, 
  List, 
  MoreVertical, 
  MapPin, 
  Users, 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Edit2, 
  Trash2, 
  AlertCircle,
  Briefcase,
  Video,
  FileText,
  Mail,
  Bell,
  CheckCircle2,
  ExternalLink,
  ChevronDown
} from 'lucide-react';
import './ManageEvents.css';


// Mock Data
const MOCK_EVENTS = [
  {
    id: 1,
    name: "TCS Ninja Virtual Recruitment Drive",
    type: "Campus Drive",
    company: "TATA Consultancy Services",
    logo: "TCS",
    date: "2026-05-20",
    startTime: "10:00 AM",
    endTime: "02:00 PM",
    venue: "Online (MS Teams)",
    registered: 143,
    capacity: 200,
    status: "Upcoming",
    eligibility: ["CS", "IT", "ECE"],
    batches: ["2025", "2026"],
    description: "Annual recruitment drive for TCS Ninja role. Open for all eligible students from 2025 and 2026 batches.",
    organizer: "TPO Office",
    contact: "tpo@campus.edu"
  },
  {
    id: 2,
    name: "AI & Future of Software Engineering",
    type: "Webinar",
    company: "Google Cloud",
    logo: "G",
    date: "2026-05-15",
    startTime: "04:00 PM",
    endTime: "05:30 PM",
    venue: "Online (Google Meet)",
    registered: 85,
    capacity: 100,
    status: "Ongoing",
    eligibility: ["All Branches"],
    batches: ["2024", "2025", "2026", "2027"],
    description: "Expert session on how AI is reshaping the software development lifecycle.",
    organizer: "Coding Club",
    contact: "cc@campus.edu"
  },
  {
    id: 3,
    name: "Full Stack Development Workshop",
    type: "Workshop",
    company: "Campus Tech Hub",
    logo: "TH",
    date: "2026-05-10",
    startTime: "09:00 AM",
    endTime: "05:00 PM",
    venue: "Lab 4, Block B",
    registered: 50,
    capacity: 50,
    status: "Completed",
    eligibility: ["CS", "IT"],
    batches: ["2026", "2027"],
    description: "Hands-on workshop on MERN stack development.",
    organizer: "Placement Cell",
    contact: "placement@campus.edu"
  },
  {
    id: 4,
    name: "Code-A-Thon 2026",
    type: "Hackathon",
    company: "Amazon AWS",
    logo: "AWS",
    date: "2026-06-05",
    startTime: "10:00 AM",
    endTime: "10:00 PM",
    venue: "Main Auditorium",
    registered: 320,
    capacity: 500,
    status: "Upcoming",
    eligibility: ["All Branches"],
    batches: ["2024", "2025", "2026", "2027"],
    description: "24-hour coding competition with exciting prizes.",
    organizer: "CS Department",
    contact: "cs_dept@campus.edu"
  },
  {
    id: 5,
    name: "Resume Building & Interview Tips",
    type: "Workshop",
    company: "Career Edge",
    logo: "CE",
    date: "2026-05-12",
    startTime: "02:00 PM",
    endTime: "04:00 PM",
    venue: "Seminar Hall 1",
    registered: 120,
    capacity: 150,
    status: "Cancelled",
    eligibility: ["All Branches"],
    batches: ["2025"],
    description: "Masterclass on crafting the perfect resume and acing technical interviews.",
    organizer: "TPO Office",
    contact: "tpo@campus.edu"
  }
];

const EVENT_TYPES = [
  "Campus Drive", "Webinar", "Workshop", "Hackathon", "Guest Lecture", "Pre-Placement Talk", "Aptitude Test"
];

const MONTHS = [
  "January", "February", "March", "April", "May", "June", 
  "July", "August", "September", "October", "November", "December"
];

const ManageEvents = () => {
  const [view, setView] = useState('card'); // card, calendar, table
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [monthFilter, setMonthFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('Newest');
  const [selectedEvents, setSelectedEvents] = useState([]);
  
  // Drawer & Modal States
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeDrawerTab, setActiveDrawerTab] = useState('Details');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  // Calendar State
  const [currentDate, setCurrentDate] = useState(new Date(2026, 4, 15)); // May 2026

  // Filtered Events
  const filteredEvents = MOCK_EVENTS.filter(event => {
    const matchesSearch = event.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         event.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || event.status === statusFilter;
    const matchesType = typeFilter === 'All Types' || event.type === typeFilter;
    
    let matchesMonth = true;
    if (monthFilter !== 'All') {
      const eventDate = new Date(event.date);
      matchesMonth = MONTHS[eventDate.getMonth()] === monthFilter;
    }

    return matchesSearch && matchesStatus && matchesType && matchesMonth;
  });

  // Sort Events
  const sortedEvents = [...filteredEvents].sort((a, b) => {
    if (sortOrder === 'Newest') return new Date(b.date) - new Date(a.date);
    if (sortOrder === 'Oldest') return new Date(a.date) - new Date(b.date);
    if (sortOrder === 'Upcoming First') return new Date(a.date) - new Date(b.date);
    if (sortOrder === 'Most Registrations') return b.registered - a.registered;
    return 0;
  });

  const stats = {
    upcoming: MOCK_EVENTS.filter(e => e.status === 'Upcoming').length,
    ongoing: MOCK_EVENTS.filter(e => e.status === 'Ongoing').length,
    completed: MOCK_EVENTS.filter(e => e.status === 'Completed').length,
    cancelled: MOCK_EVENTS.filter(e => e.status === 'Cancelled').length,
    total: MOCK_EVENTS.length
  };

  const toggleEventSelection = (id) => {
    if (selectedEvents.includes(id)) {
      setSelectedEvents(selectedEvents.filter(eventId => eventId !== id));
    } else {
      setSelectedEvents([...selectedEvents, id]);
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedEvents(filteredEvents.map(e => e.id));
    } else {
      setSelectedEvents([]);
    }
  };

  const openEventDrawer = (event) => {
    setSelectedEvent(event);
    setIsDrawerOpen(true);
    setActiveDrawerTab('Details');
  };

  const openCreateModal = () => {
    setIsEditMode(false);
    setSelectedEvent(null);
    setIsCreateModalOpen(true);
  };

  const openEditModal = (event) => {
    setIsEditMode(true);
    setSelectedEvent(event);
    setIsCreateModalOpen(true);
  };

  // Helper for type color classes
  const getTypeClass = (type) => {
    switch(type) {
      case 'Campus Drive': return 'campus-drive';
      case 'Webinar': return 'webinar';
      case 'Workshop': return 'workshop';
      case 'Hackathon': return 'hackathon';
      case 'Guest Lecture': return 'guest-lecture';
      case 'Pre-Placement Talk': return 'ppt';
      default: return 'campus-drive';
    }
  };

  // Calendar Helpers
  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const renderCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const prevMonthDays = getDaysInMonth(year, month - 1);
    
    const cells = [];
    
    // Previous month's trailing days
    for (let i = firstDay - 1; i >= 0; i--) {
      cells.push(<div key={`prev-${i}`} className="day-cell other-month"><span className="day-number">{prevMonthDays - i}</span></div>);
    }
    
    // Current month's days
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const dayEvents = MOCK_EVENTS.filter(e => e.date === dateStr);
      
      cells.push(
        <div key={d} className="day-cell" onClick={() => openCreateModal()}>
          <span className="day-number">{d}</span>
          {dayEvents.map(event => (
            <div 
              key={event.id} 
              className={`event-pill pill-${getTypeClass(event.type)}`}
              onClick={(e) => { e.stopPropagation(); openEventDrawer(event); }}
            >
              {event.name}
            </div>
          ))}
        </div>
      );
    }
    
    return cells;
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      
      <main className="flex-1 ml-64 flex flex-col h-full relative">
        <TopBar userName="Admin Panel" companyName="IIT Delhi" />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="manage-events-container">
            {/* Page Header */}
            <header className="events-header">
              <div className="header-left">
                <h1>Campus Events</h1>
                <span className="count-badge">{stats.total} Events</span>
              </div>
              <div className="header-right">
                <button className="btn-export">
                  <Download size={18} />
                  Export CSV
                </button>
                <button className="btn-create" onClick={openCreateModal}>
                  <Plus size={18} />
                  Create Event
                </button>
              </div>
            </header>

            {/* Stats Row */}
            <div className="stats-row">
              <div className="stat-card">
                <div className="stat-icon icon-upcoming"><CalendarIcon size={24} /></div>
                <div className="stat-info">
                  <span className="stat-label">Upcoming</span>
                  <span className="stat-value">{stats.upcoming}</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon icon-ongoing"><Clock size={24} /></div>
                <div className="stat-info">
                  <span className="stat-label">Ongoing</span>
                  <span className="stat-value">{stats.ongoing}</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon icon-completed"><CheckCircle2 size={24} /></div>
                <div className="stat-info">
                  <span className="stat-label">Completed</span>
                  <span className="stat-value">{stats.completed}</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon icon-cancelled"><AlertCircle size={24} /></div>
                <div className="stat-info">
                  <span className="stat-label">Cancelled</span>
                  <span className="stat-value">{stats.cancelled}</span>
                </div>
              </div>
            </div>

            {/* Filters Row */}
            <div className="filters-row">
              <div className="filters-top">
                <div className="search-container">
                  <Search size={18} className="search-icon" />
                  <input 
                    type="text" 
                    placeholder="Search by event name or company..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="status-tabs">
                  {['All', 'Upcoming', 'Ongoing', 'Completed', 'Cancelled'].map(tab => (
                    <button 
                      key={tab}
                      className={`tab ${statusFilter === tab ? 'active' : ''}`}
                      onClick={() => setStatusFilter(tab)}
                    >
                      {tab}
                      <span className="tab-badge">
                        {tab === 'All' ? stats.total : stats[tab.toLowerCase()]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="filters-bottom">
                <div className="dropdown-group">
                  <select className="filter-select" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                    <option>All Types</option>
                    {EVENT_TYPES.map(type => <option key={type}>{type}</option>)}
                  </select>
                  <select className="filter-select" value={monthFilter} onChange={(e) => setMonthFilter(e.target.value)}>
                    <option>All</option>
                    {MONTHS.map(month => <option key={month}>{month}</option>)}
                  </select>
                  <select className="filter-select" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                    <option>Newest</option>
                    <option>Oldest</option>
                    <option>Upcoming First</option>
                    <option>Most Registrations</option>
                  </select>
                </div>
                <div className="view-toggle">
                  <button className={`toggle-btn ${view === 'card' ? 'active' : ''}`} onClick={() => setView('card')}>
                    <Grid size={18} /> Card
                  </button>
                  <button className={`toggle-btn ${view === 'calendar' ? 'active' : ''}`} onClick={() => setView('calendar')}>
                    <CalendarIcon size={18} /> Calendar
                  </button>
                  <button className={`toggle-btn ${view === 'table' ? 'active' : ''}`} onClick={() => setView('table')}>
                    <List size={18} /> Table
                  </button>
                </div>
              </div>
            </div>

            {/* Views Content */}
            {view === 'card' && (
              <div className="events-grid">
                {sortedEvents.map(event => (
                  <div key={event.id} className="event-card">
                    <div className={`card-banner banner-${getTypeClass(event.type)}`}>
                      <span className="type-badge">{event.type}</span>
                      <div className="date-chip">
                        <span className="month">{MONTHS[new Date(event.date).getMonth()].substring(0, 3)}</span>
                        <span className="day">{new Date(event.date).getDate()}</span>
                      </div>
                    </div>
                    <div className="card-body">
                      <div className="card-header-info">
                        <div>
                          <h3 className="event-name">{event.name}</h3>
                          <div className="company-info">
                            <div className="company-logo-placeholder">{event.logo.substring(0, 1)}</div>
                            {event.company}
                          </div>
                        </div>
                        <span className={`status-badge status-${event.status.toLowerCase()}`}>
                          {event.status}
                        </span>
                      </div>
                      <div className="event-details-list">
                        <div className="detail-item"><CalendarIcon size={16} /> {event.date} | {event.startTime}</div>
                        <div className="detail-item"><MapPin size={16} /> {event.venue}</div>
                        <div className="detail-item"><Users size={16} /> Eligible: {event.eligibility.join(', ')}</div>
                      </div>
                      <div className="registration-stats">
                        <div className="stats-label">
                          <span>Registered</span>
                          <span><span className="reg-count">{event.registered}</span> <span className="reg-total">/ {event.capacity}</span></span>
                        </div>
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${(event.registered / event.capacity) * 100}%` }}></div>
                        </div>
                      </div>
                      <div className="eligibility-tags">
                        {event.batches.map(batch => <span key={batch} className="tag">{batch} Batch</span>)}
                      </div>
                    </div>
                    <div className="card-footer">
                      <button className="btn-view-details" onClick={() => openEventDrawer(event)}>View Details</button>
                      <div className="action-icons">
                        <button className="icon-btn" onClick={() => openEditModal(event)}><Edit2 size={18} /></button>
                        <button className="icon-btn"><MoreVertical size={18} /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {view === 'table' && (
              <div className="table-container">
                <table className="events-table">
                  <thead>
                    <tr>
                      <th><input type="checkbox" className="custom-checkbox" onChange={handleSelectAll} checked={selectedEvents.length === filteredEvents.length && filteredEvents.length > 0} /></th>
                      <th>Event Name</th>
                      <th>Type</th>
                      <th>Company</th>
                      <th>Date & Time</th>
                      <th>Venue</th>
                      <th>Registered</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedEvents.map(event => (
                      <tr key={event.id}>
                        <td><input type="checkbox" className="custom-checkbox" checked={selectedEvents.includes(event.id)} onChange={() => toggleEventSelection(event.id)} /></td>
                        <td><span className="table-event-name" onClick={() => openEventDrawer(event)}>{event.name}</span></td>
                        <td><span className={`tag ${getTypeClass(event.type)}`}>{event.type}</span></td>
                        <td>{event.company}</td>
                        <td>{event.date} | {event.startTime}</td>
                        <td>{event.venue}</td>
                        <td className={event.registered >= event.capacity ? 'reg-full' : ''}>{event.registered} / {event.capacity}</td>
                        <td><span className={`status-badge status-${event.status.toLowerCase()}`}>{event.status}</span></td>
                        <td>
                          <div className="action-icons">
                            <button className="icon-btn" onClick={() => openEditModal(event)}><Edit2 size={18} /></button>
                            <button className="icon-btn" onClick={() => { setSelectedEvent(event); setIsDeleteModalOpen(true); }}><Trash2 size={18} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {view === 'calendar' && (
              <div className="calendar-view">
                <div className="calendar-header">
                  <div className="calendar-nav">
                    <button className="nav-btn" onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}>
                      <ChevronLeft size={20} />
                    </button>
                    <h2 className="current-month">{MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}</h2>
                    <button className="nav-btn" onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}>
                      <ChevronRight size={20} />
                    </button>
                    <button className="btn-today" onClick={() => setCurrentDate(new Date(2026, 4, 15))}>Today</button>
                  </div>
                  <div className="view-toggle">
                    <button className="toggle-btn active">Month</button>
                    <button className="toggle-btn">Week</button>
                  </div>
                </div>
                <div className="calendar-grid">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="weekday-header">{day}</div>
                  ))}
                  {renderCalendar()}
                </div>
              </div>
            )}

            {/* Empty States */}
            {sortedEvents.length === 0 && (
              <div className="empty-state">
                <div className="empty-icon"><Search size={48} /></div>
                <h3>No events match your filters</h3>
                <button className="btn-secondary" onClick={() => { setStatusFilter('All'); setTypeFilter('All Types'); setSearchQuery(''); }}>Clear Filters</button>
              </div>
            )}

            {/* Bulk Actions Bar */}
            {selectedEvents.length > 0 && (
              <div className="bulk-actions-bar">
                <div className="selected-count">{selectedEvents.length} events selected</div>
                <div className="bulk-btns">
                  <button className="bulk-btn"><Download size={16} /> Export CSV</button>
                  <button className="bulk-btn"><X size={16} /> Cancel Selected</button>
                  <button className="bulk-btn bulk-btn-danger"><Trash2 size={16} /> Delete Selected</button>
                  <button className="bulk-btn" onClick={() => setSelectedEvents([])}>Cancel</button>
                </div>
              </div>
            )}

            {/* Event Detail Drawer */}
            {isDrawerOpen && selectedEvent && (
              <div className="drawer-overlay" onClick={() => setIsDrawerOpen(false)}>
                <div className="drawer-content" onClick={e => e.stopPropagation()}>
                  <div className="drawer-header">
                    <div className="drawer-header-left">
                      <h2>{selectedEvent.name}</h2>
                      <div className="drawer-badges">
                        <span className={`tag ${getTypeClass(selectedEvent.type)}`}>{selectedEvent.type}</span>
                        <span className={`status-badge status-${selectedEvent.status.toLowerCase()}`}>{selectedEvent.status}</span>
                      </div>
                    </div>
                    <button className="icon-btn" onClick={() => setIsDrawerOpen(false)}><X size={24} /></button>
                  </div>
                  
                  <div className="drawer-tabs">
                    {['Details', 'Registrations', 'Notifications', 'Activity Log'].map(tab => (
                      <button 
                        key={tab} 
                        className={`drawer-tab ${activeDrawerTab === tab ? 'active' : ''}`}
                        onClick={() => setActiveDrawerTab(tab)}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <div className="drawer-body">
                    {activeDrawerTab === 'Details' && (
                      <div className="tab-content">
                        <div className="detail-section">
                          <h3>Event Overview</h3>
                          <p className="description-text">{selectedEvent.description}</p>
                        </div>
                        <div className="info-grid">
                          <div className="info-item">
                            <label>Company</label>
                            <p>{selectedEvent.company}</p>
                          </div>
                          <div className="info-item">
                            <label>Venue / Link</label>
                            <p>{selectedEvent.venue}</p>
                          </div>
                          <div className="info-item">
                            <label>Date</label>
                            <p>{selectedEvent.date}</p>
                          </div>
                          <div className="info-item">
                            <label>Time</label>
                            <p>{selectedEvent.startTime} - {selectedEvent.endTime}</p>
                          </div>
                        </div>
                        <div className="detail-section" style={{ marginTop: '24px' }}>
                          <h3>Eligibility</h3>
                          <div className="eligibility-tags">
                            {selectedEvent.eligibility.map(e => <span key={e} className="tag">{e}</span>)}
                            {selectedEvent.batches.map(b => <span key={b} className="tag">{b} Batch</span>)}
                          </div>
                        </div>
                        <div className="detail-section">
                          <h3>Attachments</h3>
                          <button className="btn-export" style={{ width: '100%', justifyContent: 'center' }}>
                            <FileText size={18} /> Download Brochure.pdf
                          </button>
                        </div>
                        <div className="admin-actions-row" style={{ marginTop: '32px', display: 'flex', gap: '12px' }}>
                          <button className="btn-primary" style={{ flex: 1 }} onClick={() => openEditModal(selectedEvent)}>Edit Event</button>
                          <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setIsCancelModalOpen(true)}>Cancel Event</button>
                        </div>
                      </div>
                    )}

                    {activeDrawerTab === 'Registrations' && (
                      <div className="tab-content">
                        <div className="reg-stats-mini">
                          <div className="mini-stat">
                            <span className="label">Registered</span>
                            <span className="value">{selectedEvent.registered}</span>
                          </div>
                          <div className="mini-stat">
                            <span className="label">Capacity</span>
                            <span className="value">{selectedEvent.capacity}</span>
                          </div>
                          <div className="mini-stat">
                            <span className="label">Waitlist</span>
                            <span className="value">0</span>
                          </div>
                        </div>
                        <div className="search-container" style={{ width: '100%', marginBottom: '20px' }}>
                          <Search size={18} className="search-icon" />
                          <input type="text" placeholder="Search students..." />
                        </div>
                        <button className="btn-export" style={{ width: '100%', justifyContent: 'center', marginBottom: '20px' }}>
                          <Download size={18} /> Export Registrations CSV
                        </button>
                        <div className="mini-table">
                          <p style={{ textAlign: 'center', color: '#94a3b8', padding: '40px' }}>Registration list loading...</p>
                        </div>
                      </div>
                    )}

                    {activeDrawerTab === 'Notifications' && (
                      <div className="tab-content">
                        <button className="btn-primary" style={{ width: '100%', marginBottom: '24px' }}>
                          <Bell size={18} style={{ marginRight: '8px' }} /> Send New Notification
                        </button>
                        <div className="activity-timeline">
                          <div className="activity-item">
                            <div className="activity-dot"></div>
                            <div className="activity-content">
                              <p>Reminder sent to 143 students</p>
                              <span>May 18, 10:00 AM • Email & In-App</span>
                            </div>
                          </div>
                          <div className="activity-item">
                            <div className="activity-dot"></div>
                            <div className="activity-content">
                              <p>Event Published notification</p>
                              <span>May 01, 09:00 AM • In-App</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeDrawerTab === 'Activity Log' && (
                      <div className="tab-content">
                        <div className="activity-timeline">
                          <div className="activity-item">
                            <div className="activity-dot"></div>
                            <div className="activity-content">
                              <p>Event marked as Completed</p>
                              <span>By System • May 20</span>
                            </div>
                          </div>
                          <div className="activity-item">
                            <div className="activity-dot"></div>
                            <div className="activity-content">
                              <p>143 students registered</p>
                              <span>May 10</span>
                            </div>
                          </div>
                          <div className="activity-item">
                            <div className="activity-dot"></div>
                            <div className="activity-content">
                              <p>Event created by Admin</p>
                              <span>May 01</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Create/Edit Modal */}
            {isCreateModalOpen && (
              <div className="modal-overlay">
                <div className="modal-content">
                  <div className="modal-header">
                    <h2>{isEditMode ? 'Edit Event' : 'Create New Event'}</h2>
                    <button className="icon-btn" onClick={() => setIsCreateModalOpen(false)}><X size={24} /></button>
                  </div>
                  <div className="modal-body">
                    <form className="form-grid">
                      <div className="form-group full-width">
                        <label>Event Name</label>
                        <input type="text" placeholder="Enter event name" defaultValue={selectedEvent?.name} />
                      </div>
                      <div className="form-group">
                        <label>Event Type</label>
                        <select defaultValue={selectedEvent?.type}>
                          {EVENT_TYPES.map(t => <option key={t}>{t}</option>)}
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Link to Company (Optional)</label>
                        <select defaultValue={selectedEvent?.company}>
                          <option>Select Company</option>
                          <option>TATA Consultancy Services</option>
                          <option>Google Cloud</option>
                          <option>Amazon AWS</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Date</label>
                        <input type="date" defaultValue={selectedEvent?.date} />
                      </div>
                      <div className="form-group">
                        <div style={{ display: 'flex', gap: '10px' }}>
                          <div style={{ flex: 1 }}>
                            <label>Start Time</label>
                            <input type="time" defaultValue="10:00" />
                          </div>
                          <div style={{ flex: 1 }}>
                            <label>End Time</label>
                            <input type="time" defaultValue="14:00" />
                          </div>
                        </div>
                      </div>
                      <div className="form-group full-width">
                        <label>Venue / Meeting Link</label>
                        <input type="text" placeholder="e.g. Auditorium or Zoom Link" defaultValue={selectedEvent?.venue} />
                      </div>
                      <div className="form-group">
                        <label>Capacity</label>
                        <input type="number" placeholder="200" defaultValue={selectedEvent?.capacity} />
                      </div>
                      <div className="form-group">
                        <label>Registration Deadline</label>
                        <input type="date" />
                      </div>
                      <div className="form-group full-width">
                        <label>Description</label>
                        <textarea rows="4" placeholder="Event details..." defaultValue={selectedEvent?.description}></textarea>
                      </div>
                      <div className="form-group full-width">
                        <label>Eligible Branches</label>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '8px' }}>
                          {['CS', 'IT', 'ECE', 'ME', 'CE', 'EE'].map(b => (
                            <label key={b} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                              <input type="checkbox" defaultChecked={selectedEvent?.eligibility.includes(b)} /> {b}
                            </label>
                          ))}
                        </div>
                      </div>
                    </form>
                  </div>
                  <div className="modal-footer">
                    <button className="btn-secondary" onClick={() => setIsCreateModalOpen(false)}>Cancel</button>
                    <button className="btn-primary" onClick={() => setIsCreateModalOpen(false)}>
                      {isEditMode ? 'Update Event' : 'Publish Event'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Delete Confirmation Modal */}
            {isDeleteModalOpen && (
              <div className="modal-overlay">
                <div className="modal-content" style={{ maxWidth: '400px' }}>
                  <div className="modal-header">
                    <h2>Delete this event?</h2>
                    <button className="icon-btn" onClick={() => setIsDeleteModalOpen(false)}><X size={24} /></button>
                  </div>
                  <div className="modal-body">
                    <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '20px' }}>
                      This will permanently remove <strong>{selectedEvent?.name}</strong> and all registration data.
                    </p>
                    <div className="form-group">
                      <label>Type event name to confirm</label>
                      <input 
                        type="text" 
                        placeholder="Enter event name"
                        value={deleteConfirmText}
                        onChange={(e) => setDeleteConfirmText(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button className="btn-secondary" onClick={() => setIsDeleteModalOpen(false)}>Cancel</button>
                    <button 
                      className="btn-primary" 
                      style={{ background: '#ef4444' }}
                      disabled={deleteConfirmText !== selectedEvent?.name}
                      onClick={() => setIsDeleteModalOpen(false)}
                    >
                      Delete Permanently
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Cancel Modal */}
            {isCancelModalOpen && (
              <div className="modal-overlay">
                <div className="modal-content" style={{ maxWidth: '480px' }}>
                  <div className="modal-header">
                    <h2>Cancel this event?</h2>
                    <button className="icon-btn" onClick={() => setIsCancelModalOpen(false)}><X size={24} /></button>
                  </div>
                  <div className="modal-body">
                    <div className="form-group full-width">
                      <label>Cancellation Reason</label>
                      <textarea rows="3" placeholder="Explain why the event is being cancelled..."></textarea>
                    </div>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: '600' }}>
                      <input type="checkbox" defaultChecked /> Notify registered students about cancellation
                    </label>
                  </div>
                  <div className="modal-footer">
                    <button className="btn-secondary" onClick={() => setIsCancelModalOpen(false)}>Go Back</button>
                    <button className="btn-primary" style={{ background: '#ef4444' }} onClick={() => setIsCancelModalOpen(false)}>
                      Yes, Cancel Event
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};


export default ManageEvents;
