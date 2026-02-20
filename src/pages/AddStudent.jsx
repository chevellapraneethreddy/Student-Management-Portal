import Layout from '../components/Layout';
import { Save, RefreshCw, Upload, User, Mail, Phone, MapPin, Calendar, Users } from 'lucide-react';

export default function AddStudent() {
  return (
    <Layout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <header>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)' }}>Add New Student</h1>
          <p style={{ color: 'var(--text-muted)' }}>Register a new student into the management system.</p>
        </header>

        <form style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {/* Main Form Card */}
          <div style={{ 
            backgroundColor: 'var(--bg-card)', 
            padding: '32px', 
            borderRadius: 'var(--radius)', 
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--border)',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '32px'
          }}>
            {/* Personal Details Section */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <User size={20} color="var(--primary)" /> Personal Details
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '14px', fontWeight: '500', color: '#475569' }}>Full Name</label>
                <input type="text" placeholder="Enter student full name" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '14px' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '14px', fontWeight: '500', color: '#475569' }}>Email</label>
                  <input type="email" placeholder="example@email.com" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '14px' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '14px', fontWeight: '500', color: '#475569' }}>Phone Number</label>
                  <input type="tel" placeholder="+1 (555) 000-0000" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '14px' }} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '14px', fontWeight: '500', color: '#475569' }}>Gender</label>
                  <select style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '14px', backgroundColor: 'white' }}>
                    <option>Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '14px', fontWeight: '500', color: '#475569' }}>Date of Birth</label>
                  <input type="date" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '14px' }} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '14px', fontWeight: '500', color: '#475569' }}>Address</label>
                <textarea rows="3" placeholder="Enter physical address" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '14px', resize: 'none' }}></textarea>
              </div>
            </div>

            {/* Academic & Parent Details Section */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Users size={20} color="var(--primary)" /> Academic & Parent Details
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '14px', fontWeight: '500', color: '#475569' }}>Department</label>
                  <select style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '14px', backgroundColor: 'white' }}>
                    <option>Select Department</option>
                    <option>Computer Science</option>
                    <option>Mechanical Engineering</option>
                    <option>Electrical Engineering</option>
                  </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '14px', fontWeight: '500', color: '#475569' }}>Admission Year</label>
                  <input type="number" placeholder="2024" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '14px' }} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '14px', fontWeight: '500', color: '#475569' }}>Parent / Guardian Name</label>
                <input type="text" placeholder="Enter parent name" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '14px' }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '14px', fontWeight: '500', color: '#475569' }}>Parent Phone Number</label>
                <input type="tel" placeholder="+1 (555) 000-0000" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '14px' }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '14px', fontWeight: '500', color: '#475569' }}>ID / Documents Upload</label>
                <div style={{ 
                  border: '2px dashed var(--border)', 
                  borderRadius: '12px', 
                  padding: '32px', 
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '12px',
                  backgroundColor: '#f8fafc'
                }}>
                  <div style={{ backgroundColor: 'white', padding: '12px', borderRadius: '50%', boxShadow: 'var(--shadow-sm)' }}>
                    <Upload size={24} color="var(--primary)" />
                  </div>
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: '600' }}>Click to upload or drag and drop</p>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>PDF, PNG, JPG (max 5MB)</p>
                  </div>
                  <input type="file" style={{ display: 'none' }} id="file-upload" />
                  <label htmlFor="file-upload" style={{ color: 'var(--primary)', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>Browse files</label>
                </div>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
            <button type="reset" style={{ 
              backgroundColor: 'white', 
              color: 'var(--text-main)', 
              padding: '12px 24px', 
              borderRadius: '8px', 
              border: '1px solid var(--border)', 
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <RefreshCw size={18} />
              Reset Form
            </button>
            <button type="submit" style={{ 
              backgroundColor: 'var(--primary)', 
              color: 'white', 
              padding: '12px 32px', 
              borderRadius: '8px', 
              border: 'none', 
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <Save size={18} />
              Save Student
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
