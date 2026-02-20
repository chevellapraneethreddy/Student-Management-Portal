import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  UserPlus, 
  BarChart3, 
  Settings, 
  LogOut,
  GraduationCap
} from 'lucide-react';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Users, label: 'Students', path: '/students' },
  { icon: UserPlus, label: 'Add Student', path: '/add-student' },
  { icon: BarChart3, label: 'Analytics', path: '/analytics' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export default function Sidebar() {
  return (
    <aside style={{ 
      width: '260px', 
      backgroundColor: 'var(--bg-card)', 
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      position: 'sticky',
      top: 0
    }}>
      <div style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ 
          backgroundColor: 'var(--primary)', 
          padding: '8px', 
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <GraduationCap color="white" size={24} />
        </div>
        <h1 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary)' }}>Student Portal</h1>
      </div>

      <nav style={{ flex: 1, padding: '12px' }}>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: '8px',
              marginBottom: '4px',
              color: isActive ? 'var(--primary)' : 'var(--text-muted)',
              backgroundColor: isActive ? '#eff6ff' : 'transparent',
              fontWeight: isActive ? '600' : '500',
              transition: 'all 0.2s ease'
            })}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div style={{ padding: '24px', borderTop: '1px solid var(--border)' }}>
        <button style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '12px', 
          width: '100%', 
          padding: '12px 16px', 
          border: 'none', 
          backgroundColor: 'transparent',
          color: '#ef4444',
          fontWeight: '600'
        }}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
