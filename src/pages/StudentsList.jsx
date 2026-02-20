import Layout from '../components/Layout';
import { Search, Filter, MoreVertical, Edit, Trash2, ChevronLeft, ChevronRight, User } from 'lucide-react';

const students = [
  { id: 'STU001', name: 'John Doe', email: 'john@example.com', class: '3rd Year', dept: 'Computer Science', attendance: '92%' },
  { id: 'STU002', name: 'Jane Smith', email: 'jane@example.com', class: '2nd Year', dept: 'Mechanical', attendance: '85%' },
  { id: 'STU003', name: 'Robert Johnson', email: 'robert@example.com', class: '4th Year', dept: 'Electrical', attendance: '95%' },
  { id: 'STU004', name: 'Emily Davis', email: 'emily@example.com', class: '1st Year', dept: 'Civil', attendance: '88%' },
  { id: 'STU005', name: 'Michael Wilson', email: 'michael@example.com', class: '3rd Year', dept: 'Computer Science', attendance: '78%' },
  { id: 'STU006', name: 'Sarah Brown', email: 'sarah@example.com', class: '2nd Year', dept: 'Electronics', attendance: '90%' },
  { id: 'STU007', name: 'David Miller', email: 'david@example.com', class: '4th Year', dept: 'Civil', attendance: '82%' },
  { id: 'STU008', name: 'Emma Garcia', email: 'emma@example.com', class: '1st Year', dept: 'Computer Science', attendance: '97%' },
];

export default function StudentsList() {
  return (
    <Layout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)' }}>Students List</h1>
            <p style={{ color: 'var(--text-muted)' }}>Manage and view all students in the portal.</p>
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
            <User size={18} />
            Add New Student
          </button>
        </header>

        <div style={{ 
          backgroundColor: 'var(--bg-card)', 
          borderRadius: 'var(--radius)', 
          boxShadow: 'var(--shadow-sm)',
          border: '1px solid var(--border)',
          overflow: 'hidden'
        }}>
          {/* Table Controls */}
          <div style={{ padding: '20px', borderBottom: '1px solid var(--border)', display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
              <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
              <input 
                type="text" 
                placeholder="Search students..." 
                style={{ 
                  width: '100%', 
                  padding: '10px 10px 10px 40px', 
                  borderRadius: '8px', 
                  border: '1px solid var(--border)',
                  fontSize: '14px'
                }} 
              />
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <select style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'white', fontSize: '14px', color: 'var(--text-main)' }}>
                <option>All Departments</option>
                <option>Computer Science</option>
                <option>Mechanical</option>
                <option>Electrical</option>
              </select>
              <select style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'white', fontSize: '14px', color: 'var(--text-main)' }}>
                <option>All Years</option>
                <option>1st Year</option>
                <option>2nd Year</option>
                <option>3rd Year</option>
                <option>4th Year</option>
              </select>
              <button style={{ 
                padding: '10px', 
                borderRadius: '8px', 
                border: '1px solid var(--border)', 
                backgroundColor: 'white',
                display: 'flex',
                alignItems: 'center'
              }}>
                <Filter size={18} color="var(--text-muted)" />
              </button>
            </div>
          </div>

          {/* Table */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
                  <th style={{ padding: '16px 24px', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>ID</th>
                  <th style={{ padding: '16px 24px', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Name</th>
                  <th style={{ padding: '16px 24px', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Department</th>
                  <th style={{ padding: '16px 24px', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Class/Year</th>
                  <th style={{ padding: '16px 24px', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Attendance</th>
                  <th style={{ padding: '16px 24px', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--border)', transition: 'background-color 0.2s' }} className="table-row-hover">
                    <td style={{ padding: '16px 24px', fontSize: '14px', color: 'var(--text-main)', fontWeight: '500' }}>{student.id}</td>
                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{student.name}</span>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{student.email}</span>
                      </div>
                    </td>
                    <td style={{ padding: '16px 24px', fontSize: '14px', color: 'var(--text-main)' }}>{student.dept}</td>
                    <td style={{ padding: '16px 24px' }}>
                      <span style={{ 
                        fontSize: '12px', 
                        fontWeight: '600', 
                        color: 'var(--primary)', 
                        backgroundColor: '#eff6ff', 
                        padding: '4px 10px', 
                        borderRadius: '20px' 
                      }}>
                        {student.class}
                      </span>
                    </td>
                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ flex: 1, height: '6px', backgroundColor: '#e2e8f0', borderRadius: '3px', maxWidth: '100px' }}>
                          <div style={{ 
                            width: student.attendance, 
                            height: '100%', 
                            backgroundColor: parseInt(student.attendance) > 85 ? '#10b981' : '#f59e0b', 
                            borderRadius: '3px' 
                          }}></div>
                        </div>
                        <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-main)' }}>{student.attendance}</span>
                      </div>
                    </td>
                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button style={{ padding: '6px', borderRadius: '6px', border: '1px solid var(--border)', backgroundColor: 'white' }}>
                          <Edit size={16} color="var(--text-muted)" />
                        </button>
                        <button style={{ padding: '6px', borderRadius: '6px', border: '1px solid #fee2e2', backgroundColor: '#fef2f2' }}>
                          <Trash2 size={16} color="#ef4444" />
                        </button>
                        <button style={{ padding: '6px', borderRadius: '6px', border: 'none', backgroundColor: 'transparent' }}>
                          <MoreVertical size={16} color="var(--text-muted)" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div style={{ padding: '20px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Showing 1 to 8 of 152 students</span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button style={{ padding: '8px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'white' }}>
                <ChevronLeft size={18} />
              </button>
              <button style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid var(--primary)', backgroundColor: 'var(--primary)', color: 'white', fontWeight: '600', fontSize: '14px' }}>1</button>
              <button style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'white', fontWeight: '600', fontSize: '14px' }}>2</button>
              <button style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'white', fontWeight: '600', fontSize: '14px' }}>3</button>
              <button style={{ padding: '8px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'white' }}>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
