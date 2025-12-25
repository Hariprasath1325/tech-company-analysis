import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Disclaimer from './components/Disclaimer';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import CompanyList from './components/CompanyList';
import CompanyDetail from './components/CompanyDetail';

function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminInfo, setAdminInfo] = useState(null);

  const handleLogin = (info) => {
    setIsAdmin(true);
    setAdminInfo(info);
  };

  const handleLogout = () => {
    setIsAdmin(false);
    setAdminInfo(null);
  };

  return (
    <Router>
      <div className="app">
        <Navbar isAdmin={isAdmin} adminInfo={adminInfo} onLogout={handleLogout} />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<CompanyList />} />
            <Route path="/company/:id" element={<CompanyDetail />} />
            <Route path="/admin/login" element={
              isAdmin ? <Navigate to="/admin/dashboard" /> : <AdminLogin onLogin={handleLogin} />
            } />
            <Route path="/admin/dashboard" element={
              isAdmin ? <AdminDashboard /> : <Navigate to="/admin/login" />
            } />
          </Routes>
        </div>
        <Disclaimer />
        <Footer />
      </div>
    </Router>
  );
}

export default App;