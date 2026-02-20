import Layout from '../components/Layout';
import { Users, UserCheck, UserPlus, GraduationCap, ArrowUpRight } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from 'recharts';

const stats = [
  { label: 'Total Students', value: '1,284', icon: Users, color: '#3b82f6', change: '+12%' },
  { label: 'Active Students', value: '1,120', icon: UserCheck, color: '#10b981', change: '+5%' },
  { label: 'New Admissions', value: '64', icon: UserPlus, color: '#f59e0b', change: '+18%' },
  { label: 'Graduated', value: '450', icon: GraduationCap, color: '#6366f1', change: '+8%' },
];

const barData = [
  { name: 'CS', students: 400 },
  { name: 'ME', students: 300 },
  { name: 'EE', students: 200 },
  { name: 'CE', students: 278 },
  { name: 'BBA', students: 189 },
];

const lineData = [
  { month: 'Jan', admissions: 45 },
  { month: 'Feb', admissions: 52 },
  { month: 'Mar', admissions: 48 },
  { month: 'Apr', admissions: 61 },
  { month: 'May', admissions: 55 },
  { month: 'Jun', admissions: 67 },
];

const pieData = [
  { name: 'Male', value: 742 },
  { name: 'Female', value: 542 },
];
const COLORS = ['#3b82f6', '#ec4899'];

export default function Dashboard() {
  return (
    <Layout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <header>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)' }}>Dashboard Overview</h1>
          <p style={{ color: 'var(--text-muted)' }}>Welcome back! Here's what's happening today.</p>
        </header>

        {/* Stats Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
          gap: '24px' 
        }}>
          {stats.map((stat, i) => (
            <div key={i} style={{ 
              backgroundColor: 'var(--bg-card)', 
              padding: '24px', 
              borderRadius: 'var(--radius)',
              boxShadow: 'var(--shadow-sm)',
              border: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ 
                  backgroundColor: `${stat.color}15`, 
                  padding: '10px', 
                  borderRadius: '10px' 
                }}>
                  <stat.icon color={stat.color} size={24} />
                </div>
                <span style={{ 
                  fontSize: '12px', 
                  fontWeight: '600', 
                  color: '#10b981', 
                  backgroundColor: '#ecfdf5', 
                  padding: '2px 8px', 
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  {stat.change} <ArrowUpRight size={14} />
                </span>
              </div>
              <div>
                <p style={{ color: 'var(--text-muted)', fontSize: '14px', fontWeight: '500' }}>{stat.label}</p>
                <h3 style={{ fontSize: '28px', fontWeight: '700', color: 'var(--text-main)', marginTop: '4px' }}>{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
          gap: '24px' 
        }}>
          <div style={{ 
            backgroundColor: 'var(--bg-card)', 
            padding: '24px', 
            borderRadius: 'var(--radius)',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--border)'
          }}>
            <h3 style={{ marginBottom: '24px', fontSize: '18px', fontWeight: '600' }}>Students per Department</h3>
            <div style={{ height: '300px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="students" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={{ 
            backgroundColor: 'var(--bg-card)', 
            padding: '24px', 
            borderRadius: 'var(--radius)',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--border)'
          }}>
            <h3 style={{ marginBottom: '24px', fontSize: '18px', fontWeight: '600' }}>Monthly Admissions</h3>
            <div style={{ height: '300px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line type="monotone" dataKey="admissions" stroke="var(--primary)" strokeWidth={3} dot={{ fill: 'var(--primary)', strokeWidth: 2, r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'minmax(0, 1fr) 350px', 
          gap: '24px' 
        }}>
          {/* Table Placeholder or additional chart */}
          <div style={{ 
            backgroundColor: 'var(--bg-card)', 
            padding: '24px', 
            borderRadius: 'var(--radius)',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--border)'
          }}>
            <h3 style={{ marginBottom: '24px', fontSize: '18px', fontWeight: '600' }}>Gender Ratio</h3>
            <div style={{ height: '300px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingLeft: '24px' }}>
                {pieData.map((d, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: COLORS[i] }}></div>
                    <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{d.name}: {d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
