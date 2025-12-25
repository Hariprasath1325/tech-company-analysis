import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaIndustry, FaCalendar, FaArrowLeft } from 'react-icons/fa';
import { getCompanyById, getHiringDataByCompany, getJobRolesByCompany } from '../services/api';
import HiringChart from './HiringChart';
import JobRolesList from './JobRolesList';

const CompanyDetail = () => {
  const { id } = useParams();
  const [company, setCompany] = useState(null);
  const [hiringData, setHiringData] = useState([]);
  const [jobRoles, setJobRoles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompanyDetails();
  }, [id]);

  const fetchCompanyDetails = async () => {
    try {
      const [companyRes, hiringRes, jobsRes] = await Promise.all([
        getCompanyById(id),
        getHiringDataByCompany(id),
        getJobRolesByCompany(id)
      ]);
      
      setCompany(companyRes.data);
      setHiringData(hiringRes.data);
      setJobRoles(jobsRes.data);
    } catch (error) {
      console.error('Error fetching company details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading company details...</p>
      </div>
    );
  }

  if (!company) {
    return <div className="empty-state">Company not found</div>;
  }

  return (
    <div className="company-detail">
      <Link to="/" className="btn btn-secondary" style={{ marginBottom: '2rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
        <FaArrowLeft /> Back to Companies
      </Link>

      <div className="company-detail-header">
        <div className="company-detail-title">
          <h1>{company.name}</h1>
          <div className="detail-score">
            Standards Score: {company.standardsScore}
          </div>
        </div>

        <div className="company-meta">
          <div className="meta-item">
            <FaIndustry />
            <span><strong>Industry:</strong> {company.industry}</span>
          </div>
          <div className="meta-item">
            <FaCalendar />
            <span><strong>Founded:</strong> {company.foundedYear}</span>
          </div>
        </div>

        {company.description && (
          <p style={{ marginTop: '1.5rem', color: '#666', lineHeight: '1.6' }}>
            {company.description}
          </p>
        )}
      </div>

      {hiringData.length > 0 && (
        <div>
          <h2 className="section-title">Hiring Trends</h2>
          <HiringChart data={hiringData} companyName={company.name} />
        </div>
      )}

      {jobRoles.length > 0 && (
        <div>
          <h2 className="section-title">Available Job Roles</h2>
          <JobRolesList roles={jobRoles} />
        </div>
      )}

      {hiringData.length === 0 && jobRoles.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <h3>No Additional Data Available</h3>
          <p>Admin needs to add hiring data and job roles for this company</p>
        </div>
      )}
    </div>
  );
};

export default CompanyDetail;