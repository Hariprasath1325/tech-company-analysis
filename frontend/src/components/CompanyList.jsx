import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaIndustry, FaCalendar, FaStar } from 'react-icons/fa';
import { getAllCompanies } from '../services/api';

const CompanyList = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const response = await getAllCompanies();
      setCompanies(response.data);
    } catch (error) {
      console.error('Error fetching companies:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading companies...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="company-list-header">
        <h1>Tech Company Analysis Platform</h1>
        <p>Compare top technology companies based on curated data and insights</p>
      </div>

      {companies.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📊</div>
          <h3>No Companies Available</h3>
          <p>Admin needs to add companies first</p>
        </div>
      ) : (
        <div className="companies-grid">
          {companies.map((company) => (
            <Link 
              to={`/company/${company.id}`} 
              key={company.id} 
              className="company-card"
            >
              <div className="company-card-header">
                <h2 className="company-name">{company.name}</h2>
                <div className="company-score">
                  <FaStar /> {company.standardsScore}
                </div>
              </div>
              
              <div className="company-info">
                <div className="info-row">
                  <FaIndustry />
                  <span>{company.industry}</span>
                </div>
                <div className="info-row">
                  <FaCalendar />
                  <span>Founded: {company.foundedYear}</span>
                </div>
              </div>

              {company.description && (
                <p style={{ marginTop: '1rem', color: '#666', fontSize: '0.9rem' }}>
                  {company.description.substring(0, 120)}...
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default CompanyList;