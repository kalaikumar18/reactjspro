import React, { useState, useMemo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';

const ChartSection = ({kpi}) => {
  const [timeRange, setTimeRange] = useState('30');
  const [chartType, setChartType] = useState('area');

  const chartData = useMemo(() => {
    if (!kpi || !kpi.history) return [];
    const days = parseInt(timeRange);
    return kpi.history.slice(-days);
  }, [kpi, timeRange]);

  if (!kpi) return null;

  return (
    <div className="chart-section">
      <div className="chart-header">
        <div className="chart-title">{kpi.name} Trend</div>
        <div className="chart-controls">
          <div className="filter-group">
            <button className={`filter-btn ${chartType === 'area' ? 'active' : ''}`} onClick={() => setChartType('area')}>Area</button>
            <button className={`filter-btn ${chartType === 'line' ? 'active' : ''}`} onClick={() => setChartType('line')}>Line</button>
          </div>
          <div className="filter-group">
            <button className={`filter-btn ${timeRange === '7' ? 'active' : ''}`} onClick={() => setTimeRange('7')}>7D</button>
            <button className={`filter-btn ${timeRange === '14' ? 'active' : ''}`} onClick={() => setTimeRange('14')}>14D</button>
            <button className={`filter-btn ${timeRange === '30' ? 'active' : ''}`} onClick={() => setTimeRange('30')}>30D</button>
          </div>
        </div>
      </div>
      
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'area' ? (
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary-color)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--primary-color)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
              <XAxis dataKey="date" tick={{fontSize: 12, fill: 'var(--text-muted)'}} tickMargin={10} minTickGap={20} />
              <YAxis tick={{fontSize: 12, fill: 'var(--text-muted)'}} tickFormatter={(val) => val >= 1000 ? `${(val/1000).toFixed(0)}k` : val} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }}
                labelStyle={{ fontWeight: 'bold', color: 'var(--text-main)', marginBottom: '5px' }}
              />
              <Area type="monotone" dataKey="value" stroke="var(--primary-color)" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
            </AreaChart>
          ) : (
            <LineChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
              <XAxis dataKey="date" tick={{fontSize: 12, fill: 'var(--text-muted)'}} tickMargin={10} minTickGap={20} />
              <YAxis tick={{fontSize: 12, fill: 'var(--text-muted)'}} tickFormatter={(val) => val >= 1000 ? `${(val/1000).toFixed(0)}k` : val} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }}
                labelStyle={{ fontWeight: 'bold', color: 'var(--text-main)', marginBottom: '5px' }}
              />
              <Line type="monotone" dataKey="value" stroke="var(--primary-color)" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartSection;
