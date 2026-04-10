import React from 'react';
import { AlertTriangle, AlertCircle } from 'lucide-react';

const AlertPanel = ({ alerts }) => {
  if (!alerts || alerts.length === 0) return null;

  const criticals = alerts.filter(a => a.status === 'critical');
  const isCritical = criticals.length > 0;

  return (
    <div className={`alert-panel ${isCritical ? 'critical-alerts' : ''}`}>
      <div className="alert-header">
        {isCritical ? <AlertCircle size={20} /> : <AlertTriangle size={20} />}
        <span>Threshold Alerts ({alerts.length})</span>
      </div>
      <div className="alert-list">
        {alerts.map(alert => (
          <div key={alert.id} className="alert-item">
            <div className="alert-item-left">
              <span>{alert.name}</span> is currently below expected performance target.
            </div>
            <div className={`alert-item-right ${alert.status}`}>
              {alert.status.toUpperCase()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertPanel;
