import React from 'react';
import { Layers, CheckCircle, AlertTriangle, XOctagon } from 'lucide-react';

const SummaryCard = ({ total, healthy, warning, critical }) => {
  return (
    <div className="summary-grid">
      <div className="summary-card">
        <div className="summary-icon total"><Layers size={24} /></div>
        <div className="summary-details">
          <h3>Total KPIs</h3>
          <p>{total}</p>
        </div>
      </div>
      <div className="summary-card">
        <div className="summary-icon healthy"><CheckCircle size={24} /></div>
        <div className="summary-details">
          <h3>Healthy</h3>
          <p>{healthy}</p>
        </div>
      </div>
      <div className="summary-card">
        <div className="summary-icon warning"><AlertTriangle size={24} /></div>
        <div className="summary-details">
          <h3>Warning</h3>
          <p>{warning}</p>
        </div>
      </div>
      <div className="summary-card">
        <div className="summary-icon critical"><XOctagon size={24} /></div>
        <div className="summary-details">
          <h3>Critical</h3>
          <p>{critical}</p>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
