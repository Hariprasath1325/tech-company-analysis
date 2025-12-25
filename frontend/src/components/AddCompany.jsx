import React, { useState, useEffect } from 'react';
import { getAllCompanies, createCompany, deleteCompany } from '../services/api';
import { FaTrash, FaBuilding } from 'react-icons/fa';

const AddCompany = () => {
  const [companies, setCompanies] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    industry: '',
    foundedYear: '',
    standardsScore: '',
    description: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const response = await getAllCompanies();
      setCompanies(response.data);
    } catch (error) {
      console.error('Error fetching companies:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      await createCompany(formData);
      setMessage({ type: 'success', text: 'Company added successfully!' });
      setFormData({
        name: '',
        industry: '',
        foundedYear: '',
        standardsScore: '',
        description: ''
      });
      fetchCompanies();
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to add company. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this company?')) {
      try {
        await deleteCompany(id);
        setMessage({ type: 'success', text: 'Company deleted successfully!' });
        fetchCompanies();
      } catch (error) {
        setMessage({ type: 'error', text: 'Failed to delete company.' });
      }
    }
  };

  return (
    <div>
      <div className="card">
        <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <FaBuilding /> Add New Company
        </h2>

        {message.text && (
          <div className={`alert alert-${message.type}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Company Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Google, TCS, Infosys"
              required
            />
          </div>

          <div className="form-group">
            <label>Industry *</label>
            <input
              type="text"
              name="industry"
              value={formData.industry}
              onChange={handleChange}
              placeholder="e.g., IT Services, Product-based"
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Founded Year *</label>
              <input
                type="number"
                name="foundedYear"
                value={formData.foundedYear}
                onChange={handleChange}
                placeholder="e.g., 1998"
                min="1900"
                max="2024"
                required
              />
            </div>

            <div className="form-group">
              <label>Standards Score (0-100) *</label>
              <input
                type="number"
                name="standardsScore"
                value={formData.standardsScore}
                onChange={handleChange}
                placeholder="e.g., 85"
                min="0"
                max="100"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Brief description about the company..."
              rows="4"
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Adding...' : 'Add Company'}
          </button>
        </form>
      </div>

      {companies.length > 0 && (
        <div className="card" style={{ marginTop: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Existing Companies ({companies.length})</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Name</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Industry</th>
                  <th style={{ padding: '1rem', textAlign: 'center' }}>Year</th>
                  <th style={{ padding: '1rem', textAlign: 'center' }}>Score</th>
                  <th style={{ padding: '1rem', textAlign: 'center' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {companies.map((company) => (
                  <tr key={company.id} style={{ borderBottom: '1px solid #dee2e6' }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>{company.name}</td>
                    <td style={{ padding: '1rem' }}>{company.industry}</td>
                    <td style={{ padding: '1rem', textAlign: 'center' }}>{company.foundedYear}</td>
                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                      <span style={{ 
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '15px',
                        fontWeight: '600'
                      }}>
                        {company.standardsScore}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                      <button 
                        onClick={() => handleDelete(company.id)}
                        className="btn btn-danger"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                      >
                        <FaTrash /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddCompany;