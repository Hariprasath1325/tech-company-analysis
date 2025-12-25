import React from 'react';
import { FaBriefcase, FaMoneyBillWave, FaTools } from 'react-icons/fa';

const JobRolesList = ({ roles }) => {
  return (
    <div className="job-roles-grid">
      {roles.map((role) => (
        <div key={role.id} className="job-role-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <FaBriefcase style={{ color: '#667eea', fontSize: '1.5rem' }} />
            <h3 className="job-role-title">{role.roleName}</h3>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaMoneyBillWave style={{ color: '#2ed573' }} />
            <span className="job-role-salary">{role.salaryRange}</span>
          </div>

          {role.description && (
            <p style={{ margin: '1rem 0', color: '#666', fontSize: '0.9rem' }}>
              {role.description}
            </p>
          )}

          <div className="job-role-skills">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <FaTools style={{ color: '#667eea' }} />
              <span className="skills-label">Required Skills:</span>
            </div>
            <div className="skills-tags">
              {role.skills.split(',').map((skill, index) => (
                <span key={index} className="skill-tag">
                  {skill.trim()}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default JobRolesList;