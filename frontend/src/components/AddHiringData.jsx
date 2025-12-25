import React, { useState, useEffect } from 'react';
import { getAllCompanies, createHiringData } from '../services/api';
import { FaChartLine } from 'react-icons/fa';

const AddHiringData = () => {
  const [companies, setCompanies] = useState([]);
  const [formData, setFormData] = useState({
    companyId: '',
    year: '',
    hiringCount: ''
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
      await createHiringData({
        companyId: parseInt(formData.companyId),
        year: parseInt(formData.year),
        hiringCount: parseInt(formData.hiringCount)
      });
      setMessage({ type: 'success', text: 'Hiring data added successfully!' });
      setFormData({
        companyId: '',
        year: '',
        hiringCount: ''
      });
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to add hiring data. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <FaChartLine /> Add Hiring Data
      </h2>

      {message.text && (
        <div className={`alert alert-${message.type}`}>
          {message.text}
        </div>
      )}

      {companies.length === 0 ? (
        <div className="alert alert-error">
          No companies available. Please add companies first.
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Company *</label>
            <select
              name="companyId"
              value={formData.companyId}
              onChange={handleChange}
              required
            >
              <option value="">-- Choose a company --</option>
              {companies.map((company) => (
                <option key={company.id} value={company.id}>
                  {company.name}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Year *</label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                placeholder="e.g., 2023"
                min="2000"
                max="2030"
                required
              />
            </div>

            <div className="form-group">
              <label>Hiring Count *</label>
              <input
                type="number"
                name="hiringCount"
                value={formData.hiringCount}
                onChange={handleChange}
                placeholder="e.g., 5000"
                min="0"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Adding...' : 'Add Hiring Data'}
          </button>
        </form>
      )}

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#e7f3ff', borderRadius: '10px', fontSize: '0.9rem' }}>
        <strong>💡 Tip:</strong> Add multiple years of data for each company to create meaningful hiring trend charts.
      </div>
    </div>
  );
};

export default AddHiringData;