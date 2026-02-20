import { User, Bell, Shield, Palette, Save } from 'lucide-react';
import Layout from '../components/Layout';

const SettingSection = ({ icon: Icon, title, description, children }) => (
  <div style={{ 
    backgroundColor: 'white', 
    borderRadius: '16px', 
    padding: '24px', 
    marginBottom: '24px',
    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)',
    border: '1px solid #f1f5f9'
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
      <div style={{ 
        backgroundColor: '#eff6ff', 
        padding: '10px', 
        borderRadius: '12px',
        color: 'var(--primary)'
      }}>
        <Icon size={24} />
      </div>
      <div>
        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b' }}>{title}</h3>
        <p style={{ fontSize: '14px', color: '#64748b' }}>{description}</p>
      </div>
    </div>
    {children}
  </div>
);

const SettingRow = ({ label, control }) => (
  <div style={{ 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    padding: '12px 0',
    borderBottom: '1px solid #f8fafc'
  }}>
    <span style={{ fontSize: '15px', fontWeight: '500', color: '#475569' }}>{label}</span>
    {control}
  </div>
);

export default function Settings() {
  return (
    <Layout>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a' }}>Settings</h1>
          <p style={{ color: '#64748b', marginTop: '4px' }}>Manage your portal preferences and account details</p>
        </div>

        <SettingSection 
          icon={User} 
          title="Profile Information" 
          description="Update your personal details and public profile"
        >
          <div style={{ display: 'flex', gap: '20px', flexDirection: 'column' }}>
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                borderRadius: '50%', 
                backgroundColor: '#e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                fontWeight: '600',
                color: '#64748b'
              }}>
                AD
              </div>
              <button style={{ 
                padding: '8px 16px', 
                borderRadius: '8px', 
                border: '1px solid #e2e8f0',
                backgroundColor: 'white',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer'
              }}>
                Change Photo
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#64748b', marginBottom: '6px' }}>Full Name</label>
                <input type="text" defaultValue="Admin User" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#64748b', marginBottom: '6px' }}>Email</label>
                <input type="email" defaultValue="admin@studentportal.com" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
              </div>
            </div>
          </div>
        </SettingSection>

        <SettingSection 
          icon={Bell} 
          title="Notifications" 
          description="Configure how you receive alerts and updates"
        >
          <SettingRow label="Email Notifications" control={<input type="checkbox" defaultChecked />} />
          <SettingRow label="Push Notifications" control={<input type="checkbox" defaultChecked />} />
          <SettingRow label="Weekly Reports" control={<input type="checkbox" />} />
        </SettingSection>

        <SettingSection 
          icon={Shield} 
          title="Security" 
          description="Keep your account secure with these settings"
        >
          <SettingRow label="Two-Factor Authentication" control={<button style={{ color: 'var(--primary)', fontWeight: '600', background: 'none', border: 'none', cursor: 'pointer' }}>Enable</button>} />
          <SettingRow label="Change Password" control={<button style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #e2e8f0', backgroundColor: '#f8fafc', fontSize: '13px' }}>Update Now</button>} />
        </SettingSection>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
          <button style={{ 
            padding: '12px 24px', 
            borderRadius: '10px', 
            border: '1px solid #e2e8f0', 
            backgroundColor: 'white', 
            fontWeight: '600' 
          }}>
            Discard
          </button>
          <button style={{ 
            padding: '12px 24px', 
            borderRadius: '10px', 
            border: 'none', 
            backgroundColor: 'var(--primary)', 
            color: 'white', 
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <Save size={18} />
            Save Changes
          </button>
        </div>
      </div>
    </Layout>
  );
}
