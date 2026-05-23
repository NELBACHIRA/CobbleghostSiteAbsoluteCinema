
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Layout from './components/Layout';

// Pages
import Home from './pages/Home';
import Spawns from './pages/Spawns';
import VIP from './pages/VIP';
import Login from './pages/Login';
import Admin from './pages/Admin';
import Feedback from './pages/Feedback';

const PrivateRoute: React.FC<{ children: React.ReactNode; adminOnly?: boolean }> = ({ children, adminOnly }) => {
  const { isAuthenticated, isAdmin } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  if (adminOnly && !isAdmin) {
    return <Navigate to="/" />;
  }
  
  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/spawns" element={<Spawns />} />
            <Route path="/vip" element={<VIP />} />
            <Route path="/login" element={<Login />} />
            <Route path="/feedback" element={<Feedback />} />
            
            <Route 
              path="/admin" 
              element={
                <PrivateRoute adminOnly>
                  <Admin />
                </PrivateRoute>
              } 
            />
            
            {/* Fallback routes */}
            <Route path="/eventos" element={<Home />} />
            <Route path="/perfil" element={<Home />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
};

export default App;
