import React from 'react';
import { TrendingUp, TrendingDown, Minus, Clock, CheckCircle2, AlertCircle, XCircle } from 'lucide-react';
import { formatValue, getTrendStats, formatRelativeTime } from '../utils/kpiHelpers';
import ProgressBar from './ProgressBar';

const KpiCard = ({ kpi, onClick, isSelected }) => {
  const { direction, percent, isGood } = getTrendStats(kpi.value, kpi.previousValue, kpi.goodDirection);

  const getStatusIcon = () => {
    switch (kpi.status) {
      case 'healthy':
        return <CheckCircle2 size={14} />;
      case 'warning':
        return <AlertCircle size={14} />;
      case 'critical':
        return <XCircle size={14} />;
      default:
        return null;
    }
  };

  return (
    <div
      className={`kpi-card ${kpi.status}`}
      onClick={() => onClick(kpi)}
      style={isSelected ? { outline: '2px solid var(--primary-color)' } : { cursor: 'pointer' }}
    >
      <div className="kpi-header">
        <div className="kpi-title">{kpi.name}</div>
        <div className={`badge ${kpi.status}`}>
          {getStatusIcon()}
          {kpi.status.charAt(0).toUpperCase() + kpi.status.slice(1)}
        </div>
      </div>

      <div className="kpi-value-section">
        <span className="kpi-value">{formatValue(kpi.value, kpi.unit)}</span>
      </div>

      <div className="historical-comparison">
        <span className={`kpi-trend ${direction} ${isGood ? 'good' : 'bad'}`}>
          {direction === 'up' && <TrendingUp size={16} />}
          {direction === 'down' && <TrendingDown size={16} />}
          {direction === 'neutral' && <Minus size={16} />}
          {direction !== 'neutral' && `${percent}%`}
        </span>
        <span className="comparison-value">
          vs previous {formatValue(kpi.previousValue, kpi.unit)}
        </span>
      </div>

      <ProgressBar percent={kpi.percentToTarget} status={kpi.status} />

      <div className="kpi-footer">
        <span>Target: {formatValue(kpi.target, kpi.unit)}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Clock size={12} /> {formatRelativeTime(kpi.updatedAt)}
        </span>
      </div>
    </div>
  );
};

export default KpiCard;