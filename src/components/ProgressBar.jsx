import React from 'react';

const ProgressBar = ({ percent, status }) => {
  const safePercent = Math.min(100, Math.max(0, percent)) || 0;
  
  return (
    <div className="progress-container">
      <div className="progress-info">
        <span>Progress to Target</span>
        <span>{safePercent.toFixed(1)}%</span>
      </div>
      <div className="progress-track">
        <div 
          className={`progress-fill ${status}`} 
          style={{ width: `${safePercent}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
