import React, { useState } from 'react';
import AddCompany from './AddCompany';
import AddHiringData from './AddHiringData';
import AddJobRole from './AddJobRole';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('company');

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Manage companies, hiring data, and job roles</p>
      </div>

      <div className="dashboard-tabs">
        <button 
          className={`tab-button ${activeTab === 'company' ? 'active' : ''}`}
          onClick={() => setActiveTab('company')}
        >
          📊 Manage Companies
        </button>
        <button 
          className={`tab-button ${activeTab === 'hiring' ? 'active' : ''}`}
          onClick={() => setActiveTab('hiring')}
        >
          📈 Add Hiring Data
        </button>
        <button 
          className={`tab-button ${activeTab === 'jobs' ? 'active' : ''}`}
          onClick={() => setActiveTab('jobs')}
        >
          💼 Add Job Roles
        </button>
      </div>

      <div>
        {activeTab === 'company' && <AddCompany />}
        {activeTab === 'hiring' && <AddHiringData />}
        {activeTab === 'jobs' && <AddJobRole />}
      </div>
    </div>
  );
};

export default AdminDashboard;