import Layout from '../components/Layout';
import { Download, TrendingUp, Users, BookOpen, Clock, Calendar } from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, ComposedChart, Line
} from 'recharts';

const performanceData = [
  { subject: 'Math', avg: 85, target: 80 },
  { subject: 'Science', avg: 72, target: 80 },
  { subject: 'History', avg: 90, target: 80 },
  { subject: 'Art', avg: 88, target: 80 },
  { subject: 'Sports', avg: 95, target: 80 },
];

const attendanceTrend = [
  { day: 'Mon', attendance: 92 },
  { day: 'Tue', attendance: 88 },
  { day: 'Wed', attendance: 95 },
  { day: 'Thu', attendance: 91 },
  { day: 'Fri', attendance: 84 },
];

export default function Analytics() {
  return (
    <Layout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)' }}>Analytics Dashboard</h1>
            <p style={{ color: 'var(--text-muted)' }}>Deep dive into student performance and institutional metrics.</p>
          </div>
          <button style={{ 
            backgroundColor: 'white', 
            color: 'var(--text-main)', 
            padding: '10px 20px', 
            borderRadius: '8px', 
            border: '1px solid var(--border)', 
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <Download size={18} />
            Export Data
          </button>
        </header>

        {/* KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
          {[
            { label: 'Avg Attendance', value: '91.2%', icon: Clock, color: '#3b82f6' },
            { label: 'Pass Rate', value: '88.5%', icon: TrendingUp, color: '#10b981' },
            { label: 'Total Courses', value: '42', icon: BookOpen, color: '#f59e0b' },
            { label: 'Faculty Ratio', value: '1:15', icon: Users, color: '#6366f1' },
          ].map((kpi, i) => (
            <div key={i} style={{ 
              backgroundColor: 'white', 
              padding: '24px', 
              borderRadius: 'var(--radius)', 
              boxShadow: 'var(--shadow-sm)',
              border: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              gap: '20px',
              transition: 'transform 0.2s',
              cursor: 'pointer'
            }} className="hover:scale-105">
              <div style={{ backgroundColor: `${kpi.color}15`, padding: '12px', borderRadius: '12px' }}>
                <kpi.icon size={24} color={kpi.color} />
              </div>
              <div>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: '500' }}>{kpi.label}</p>
                <h3 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)' }}>{kpi.value}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Main Analytics Content */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
          <div style={{ 
            backgroundColor: 'white', 
            padding: '24px', 
            borderRadius: 'var(--radius)', 
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--border)'
          }}>
            <h3 style={{ marginBottom: '24px', fontSize: '18px', fontWeight: '600' }}>Department-wise Performance</h3>
            <div style={{ height: '350px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="subject" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="avg" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                  <Line type="monotone" dataKey="target" stroke="#ef4444" strokeWidth={2} dot={false} strokeDasharray="5 5" />
                </ComposedChart>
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
            <h3 style={{ marginBottom: '24px', fontSize: '18px', fontWeight: '600' }}>Daily Attendance</h3>
            <div style={{ height: '350px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={attendanceTrend}>
                  <defs>
                    <linearGradient id="colorAttend" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="attendance" stroke="var(--primary)" fillOpacity={1} fill="url(#colorAttend)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div style={{ 
          backgroundColor: 'white', 
          padding: '24px', 
          borderRadius: 'var(--radius)', 
          boxShadow: 'var(--shadow-sm)',
          border: '1px solid var(--border)'
        }}>
          <h3 style={{ marginBottom: '24px', fontSize: '18px', fontWeight: '600' }}>Quick Insights</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {[
              { title: 'Top Department', value: 'Computer Science', desc: '+5% growth this month' },
              { title: 'Best Attendance', value: 'Mechanical', desc: '98% avg last week' },
              { title: 'New Registrations', value: '124 Students', desc: 'Highest in last 3 years' },
            ].map((insight, i) => (
              <div key={i} style={{ border: '1px solid var(--border)', padding: '20px', borderRadius: '12px' }}>
                <p style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>{insight.title}</p>
                <h4 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '4px' }}>{insight.value}</h4>
                <p style={{ fontSize: '13px', color: '#10b981' }}>{insight.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
