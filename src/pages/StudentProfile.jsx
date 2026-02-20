import Layout from '../components/Layout';
import { Mail, Phone, MapPin, Calendar, BookOpen, Clock, Edit2, ArrowLeft, Star } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line
} from 'recharts';
import { useNavigate } from 'react-router-dom';

const attendanceData = [
  { month: 'Jan', attendance: 85 },
  { month: 'Feb', attendance: 90 },
  { month: 'Mar', attendance: 78 },
  { month: 'Apr', attendance: 92 },
  { month: 'May', attendance: 95 },
];

const gradeData = [
  { course: 'CS101', grade: 92 },
  { course: 'MATH202', grade: 85 },
  { course: 'ENG101', grade: 88 },
  { course: 'PHY201', grade: 75 },
  { course: 'LAB101', grade: 98 },
];

export default function StudentProfile() {
  const navigate = useNavigate();

  return (
    <Layout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <button 
              onClick={() => navigate('/students')}
              style={{ padding: '8px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'white' }}
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)' }}>Student Profile</h1>
              <p style={{ color: 'var(--text-muted)' }}>Viewing detailed information for John Doe</p>
            </div>
          </div>
          <button style={{ 
            backgroundColor: 'var(--primary)', 
            color: 'white', 
            padding: '10px 20px', 
            borderRadius: '8px', 
            border: 'none', 
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <Edit2 size={18} />
            Edit Profile
          </button>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '350px 1fr', gap: '24px', alignItems: 'start' }}>
          {/* Sidebar Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ 
              backgroundColor: 'white', 
              padding: '32px', 
              borderRadius: 'var(--radius)', 
              boxShadow: 'var(--shadow-sm)',
              border: '1px solid var(--border)',
              textAlign: 'center'
            }}>
              <div style={{ 
                width: '120px', 
                height: '120px', 
                borderRadius: '50%', 
                backgroundColor: '#eff6ff', 
                margin: '0 auto 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '4px solid white',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }}>
                <span style={{ fontSize: '40px', fontWeight: '700', color: 'var(--primary)' }}>JD</span>
              </div>
              <h2 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-main)' }}>John Doe</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '20px' }}>Computer Science • 3rd Year</p>
              
              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', borderTop: '1px solid var(--border)', paddingTop: '20px' }}>
                <div style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)' }}>3.8</p>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>GPA</p>
                </div>
                <div style={{ width: '1px', height: '30px', backgroundColor: 'var(--border)' }}></div>
                <div style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)' }}>92%</p>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Attend.</p>
                </div>
                <div style={{ width: '1px', height: '30px', backgroundColor: 'var(--border)' }}></div>

                <div style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)' }}>24</p>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Credits</p>
                </div>
              </div>
            </div>

            <div style={{ 
              backgroundColor: 'white', 
              padding: '24px', 
              borderRadius: 'var(--radius)', 
              boxShadow: 'var(--shadow-sm)',
              border: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600' }}>Contact Information</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Mail size={18} color="var(--text-muted)" />
                  <span style={{ fontSize: '14px' }}>john.doe@university.edu</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Phone size={18} color="var(--text-muted)" />
                  <span style={{ fontSize: '14px' }}>+1 (555) 123-4567</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <MapPin size={18} color="var(--text-muted)" />
                  <span style={{ fontSize: '14px' }}>123 University Ave, Campus Town</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Calendar size={18} color="var(--text-muted)" />
                  <span style={{ fontSize: '14px' }}>Joined Sept 2022</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ 
              backgroundColor: 'white', 
              padding: '24px', 
              borderRadius: 'var(--radius)', 
              boxShadow: 'var(--shadow-sm)',
              border: '1px solid var(--border)'
            }}>
              <h3 style={{ marginBottom: '24px', fontSize: '18px', fontWeight: '600' }}>Academic Progress</h3>
              <div style={{ height: '300px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip />
                    <Line type="monotone" dataKey="attendance" stroke="var(--primary)" strokeWidth={3} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div style={{ 
                backgroundColor: 'white', 
                padding: '24px', 
                borderRadius: 'var(--radius)', 
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--border)'
              }}>
                <h3 style={{ marginBottom: '24px', fontSize: '18px', fontWeight: '600' }}>Current Grades</h3>
                <div style={{ height: '250px' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={gradeData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                      <XAxis type="number" hide />
                      <YAxis dataKey="course" type="category" axisLine={false} tickLine={false} width={80} />
                      <Tooltip />
                      <Bar dataKey="grade" fill="#10b981" radius={[0, 4, 4, 0]} barSize={20} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div style={{ 
                backgroundColor: 'white', 
                padding: '24px', 
                borderRadius: 'var(--radius)', 
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--border)'
              }}>
                <h3 style={{ marginBottom: '24px', fontSize: '18px', fontWeight: '600' }}>Achievements</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[
                    { title: 'Dean\'s List', date: 'Fall 2023', icon: Star, color: '#f59e0b' },
                    { title: 'Hackathon Winner', date: 'Spring 2023', icon: BookOpen, color: '#3b82f6' },
                    { title: 'Research Assistant', date: 'Ongoing', icon: Clock, color: '#10b981' },
                  ].map((ach, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '12px', borderRadius: '12px', backgroundColor: '#f8fafc' }}>
                      <div style={{ backgroundColor: 'white', padding: '8px', borderRadius: '8px' }}>
                        <ach.icon size={20} color={ach.color} />
                      </div>
                      <div>
                        <p style={{ fontSize: '14px', fontWeight: '600' }}>{ach.title}</p>
                        <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{ach.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
