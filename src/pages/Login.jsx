import { GraduationCap, Mail, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Login({ onLogin }) {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onLogin) onLogin();
    navigate('/');
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      backgroundColor: '#f8fafc',
      backgroundImage: 'radial-gradient(#e2e8f0 1px, transparent 1px)',
      backgroundSize: '40px 40px'
    }}>
      <div style={{ 
        width: '100%', 
        maxWidth: '400px', 
        padding: '40px', 
        backgroundColor: 'rgba(255, 255, 255, 0.9)', 
        borderRadius: '16px',
        boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
        backdropFilter: 'blur(10px)',
        border: '1px solid white'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ 
            backgroundColor: 'var(--primary)', 
            width: '48px', 
            height: '48px', 
            borderRadius: '12px', 
            margin: '0 auto 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <GraduationCap color="white" size={28} />
          </div>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#1e293b' }}>Student Portal</h1>
          <p style={{ color: '#64748b', marginTop: '8px' }}>Sign in to manage your students</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ position: 'relative' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#475569', marginBottom: '6px' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} size={18} />
              <input 
                type="email" 
                placeholder="admin@studentportal.com" 
                required
                style={{ 
                  width: '100%', 
                  padding: '12px 12px 12px 40px', 
                  borderRadius: '8px', 
                  border: '1px solid #e2e8f0',
                  fontSize: '14px'
                }} 
              />
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <label style={{ fontSize: '14px', fontWeight: '500', color: '#475569' }}>Password</label>
              <a href="#" style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: '600' }}>Forgot password?</a>
            </div>
            <div style={{ position: 'relative' }}>
              <Lock style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} size={18} />
              <input 
                type="password" 
                placeholder="••••••••" 
                required
                style={{ 
                  width: '100%', 
                  padding: '12px 12px 12px 40px', 
                  borderRadius: '8px', 
                  border: '1px solid #e2e8f0',
                  fontSize: '14px'
                }} 
              />
            </div>
          </div>

          <button type="submit" style={{ 
            backgroundColor: 'var(--primary)', 
            color: 'white', 
            padding: '12px', 
            borderRadius: '8px', 
            border: 'none', 
            fontWeight: '600',
            fontSize: '16px',
            marginTop: '8px',
            transition: 'background-color 0.2s'
          }}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
