import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Users, 
  Calendar, 
  CalendarCheck, 
  Settings, 
  LogOut, 
  Search,
  MoreVertical,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

const AdminDashboard = () => {
  const appointments = [
    { id: '#APT-101', patient: 'Alice Freeman', doctor: 'Dr. Johnson', date: '2024-04-10', time: '10:00 AM', status: 'Confirmed' },
    { id: '#APT-102', patient: 'Bob Roberts', doctor: 'Dr. Chen', date: '2024-04-10', time: '11:15 AM', status: 'Pending' },
    { id: '#APT-103', patient: 'Charlie Brown', doctor: 'Dr. Williams', date: '2024-04-10', time: '02:00 PM', status: 'Confirmed' },
    { id: '#APT-104', patient: 'Diana Prince', doctor: 'Dr. Smith', date: '2024-04-11', time: '09:30 AM', status: 'In-Progress' },
  ];

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="logo" style={{ marginBottom: '3rem' }}>
          <BarChart3 size={28} />
          <span>VitaAdmin</span>
        </div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flexGrow: 1 }}>
          <button className="btn btn-secondary" style={{ justifyContent: 'flex-start', background: 'var(--accent)', border: 'none' }}>
            <BarChart3 size={18} /> Dashboard
          </button>
          <button className="btn btn-secondary" style={{ justifyContent: 'flex-start', border: 'none' }}>
            <CalendarCheck size={18} /> Appointments
          </button>
          <button className="btn btn-secondary" style={{ justifyContent: 'flex-start', border: 'none' }}>
            <Users size={18} /> Patients
          </button>
          <button className="btn btn-secondary" style={{ justifyContent: 'flex-start', border: 'none' }}>
            <Settings size={18} /> Settings
          </button>
        </nav>
        
        <button className="btn btn-secondary" style={{ justifyContent: 'flex-start', border: 'none', color: '#ef4444' }}>
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {/* Content */}
      <main className="admin-content">
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <h1 style={{ fontSize: '1.75rem', margin: 0 }}>Dashboard Overview</h1>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted-foreground)' }} />
            <input 
              type="text" 
              placeholder="Search appointments..." 
              style={{ padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '2rem', border: '1px solid var(--border)', width: '300px' }} 
            />
          </div>
        </header>

        <div className="stats-grid">
          {[
            { label: 'Total Appointments', value: '112', change: '+12%', icon: Calendar },
            { label: 'Total Patients', value: '45', change: '+5%', icon: Users },
            { label: 'Pending Bookings', value: '18', change: '-2%', icon: Clock },
            { label: 'Completed', value: '84', change: '+8%', icon: CheckCircle },
          ].map((stat, i) => (
            <div key={i} className="stat-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ padding: '0.75rem', background: 'var(--accent)', borderRadius: '0.75rem', color: 'var(--primary)' }}>
                  <stat.icon size={20} />
                </div>
                <span style={{ fontSize: '0.75rem', color: stat.change.startsWith('+') ? '#10b981' : '#f43f5e', fontWeight: 600 }}>
                  {stat.change}
                </span>
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{stat.value}</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-xl)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.25rem' }}>Recent Appointments</h2>
            <button className="nav-link" style={{ fontSize: '0.875rem' }}>View All</button>
          </div>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  <th style={{ padding: '1rem', color: 'var(--muted-foreground)', fontWeight: 500, fontSize: '0.875rem' }}>Patient</th>
                  <th style={{ padding: '1rem', color: 'var(--muted-foreground)', fontWeight: 500, fontSize: '0.875rem' }}>Doctor</th>
                  <th style={{ padding: '1rem', color: 'var(--muted-foreground)', fontWeight: 500, fontSize: '0.875rem' }}>Date/Time</th>
                  <th style={{ padding: '1rem', color: 'var(--muted-foreground)', fontWeight: 500, fontSize: '0.875rem' }}>Status</th>
                  <th style={{ padding: '1rem' }}></th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((apt, i) => (
                  <tr key={i} style={{ borderBottom: i === appointments.length - 1 ? 'none' : '1px solid var(--border)' }}>
                    <td style={{ padding: '1.25rem 1rem' }}>
                      <div style={{ fontWeight: 600 }}>{apt.patient}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>{apt.id}</div>
                    </td>
                    <td style={{ padding: '1.25rem 1rem', fontSize: '0.9rem' }}>{apt.doctor}</td>
                    <td style={{ padding: '1.25rem 1rem' }}>
                      <div style={{ fontSize: '0.9rem' }}>{apt.date}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>{apt.time}</div>
                    </td>
                    <td style={{ padding: '1.25rem 1rem' }}>
                      <span style={{ 
                        padding: '0.25rem 0.75rem', 
                        borderRadius: '2rem', 
                        fontSize: '0.75rem', 
                        fontWeight: 600,
                        background: apt.status === 'Confirmed' ? 'rgba(16, 185, 129, 0.1)' : apt.status === 'Pending' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(99, 102, 241, 0.1)',
                        color: apt.status === 'Confirmed' ? '#10b981' : apt.status === 'Pending' ? '#f59e0b' : '#6366f1'
                      }}>
                        {apt.status}
                      </span>
                    </td>
                    <td style={{ padding: '1.25rem 1rem', textAlign: 'right' }}>
                      <button style={{ background: 'none', color: 'var(--muted-foreground)' }}><MoreVertical size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
