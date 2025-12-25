import React from 'react';
import { FaExclamationTriangle } from 'react-icons/fa';

const Disclaimer = () => {
  return (
    <div className="disclaimer">
      <div className="disclaimer-content">
        <FaExclamationTriangle className="disclaimer-icon" />
        <p className="disclaimer-text">
          <strong>Educational Purpose Disclaimer:</strong> All data shown is manually curated 
          and used strictly for educational and comparison purposes. This platform does not 
          provide real-time or official company information.
        </p>
      </div>
    </div>
  );
};

export default Disclaimer;