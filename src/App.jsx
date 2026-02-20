import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import StudentsList from './pages/StudentsList';
import AddStudent from './pages/AddStudent';
import Analytics from './pages/Analytics';
import StudentProfile from './pages/StudentProfile';
import Settings from './pages/Settings';

const ProtectedRoute = ({ children, isAuthenticated }) => {
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = () => setIsAuthenticated(true);
  const logout = () => setIsAuthenticated(false);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login onLogin={login} />} />
        
        {/* Protected Routes */}
        <Route path="/" element={<ProtectedRoute isAuthenticated={isAuthenticated}><Dashboard /></ProtectedRoute>} />
        <Route path="/students" element={<ProtectedRoute isAuthenticated={isAuthenticated}><StudentsList /></ProtectedRoute>} />
        <Route path="/add-student" element={<ProtectedRoute isAuthenticated={isAuthenticated}><AddStudent /></ProtectedRoute>} />
        <Route path="/analytics" element={<ProtectedRoute isAuthenticated={isAuthenticated}><Analytics /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute isAuthenticated={isAuthenticated}><Settings onLogout={logout} /></ProtectedRoute>} />
        <Route path="/student/:id" element={<ProtectedRoute isAuthenticated={isAuthenticated}><StudentProfile /></ProtectedRoute>} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
