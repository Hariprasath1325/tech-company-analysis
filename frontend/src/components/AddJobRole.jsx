import React, { useState, useEffect } from 'react';
import { getAllCompanies, createJobRole } from '../services/api';
import { FaBriefcase } from 'react-icons/fa';

const AddJobRole = () => {
  const [companies, setCompanies] = useState([]);
  const [formData, setFormData] = useState({
    companyId: '',
    roleName: '',
    skills: '',
    salaryRange: '',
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
      await createJobRole({
        companyId: parseInt(formData.companyId),
        roleName: formData.roleName,
        skills: formData.skills,
        salaryRange: formData.salaryRange,
        description: formData.description
      });
      setMessage({ type: 'success', text: 'Job role added successfully!' });
      setFormData({
        companyId: '',
        roleName: '',
        skills: '',
        salaryRange: '',
        description: ''
      });
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to add job role. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <FaBriefcase /> Add Job Role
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

          <div className="form-group">
            <label>Job Role Name *</label>
            <input
              type="text"
              name="roleName"
              value={formData.roleName}
              onChange={handleChange}
              placeholder="e.g., Software Engineer, Data Analyst"
              required
            />
          </div>

          <div className="form-group">
            <label>Required Skills (comma-separated) *</label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="e.g., Java, Spring Boot, MySQL, React"
              required
            />
          </div>

          <div className="form-group">
            <label>Salary Range *</label>
            <input
              type="text"
              name="salaryRange"
              value={formData.salaryRange}
              onChange={handleChange}
              placeholder="e.g., ₹6-10 LPA or $80k-$120k"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Brief description of the role and responsibilities..."
              rows="4"
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Adding...' : 'Add Job Role'}
          </button>
        </form>
      )}

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#e7f3ff', borderRadius: '10px', fontSize: '0.9rem' }}>
        <strong>💡 Example Skills:</strong> Java, Python, JavaScript, React, Angular, Spring Boot, Node.js, MySQL, MongoDB, AWS, Docker, Kubernetes
      </div>
    </div>
  );
};

export default AddJobRole;