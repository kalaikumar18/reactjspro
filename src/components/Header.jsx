import React, { useState, useEffect } from 'react';
import { Activity, Bell } from 'lucide-react';

const Header = ({ isLive }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentDate(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <header className="header">
      <div className="header-title">
        <Activity size={24} />
        <span>KPI Monitoring System</span>
      </div>
      <div className="header-right">
        <div className="date-display">{formatDate(currentDate)}</div>
        {isLive && (
          <div className="live-indicator">
            <div className="pulse"></div>
            Live Data
          </div>
        )}
        <Bell size={20} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} />
      </div>
    </header>
  );
};

export default Header;
