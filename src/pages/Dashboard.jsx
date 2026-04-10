import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import SummaryCard from '../components/SummaryCard';
import AlertPanel from '../components/AlertPanel';
import KpiCard from '../components/KpiCard';
import ChartSection from '../components/ChartSection';
import { getKpis, getLiveKpis } from '../services/api';
import { RefreshCw, AlertOctagon } from 'lucide-react';

const Dashboard = () => {
  const [kpis, setKpis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedKpi, setSelectedKpi] = useState(null);
  const [isLive] = useState(true);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getKpis();
      setKpis(data);

      if (data.length > 0) {
        setSelectedKpi(data[0]);
      }
    } catch (err) {
      setError('Failed to load KPI data. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    if (!isLive || loading || error) return;

    const interval = setInterval(async () => {
      try {
        const liveData = await getLiveKpis();
        setKpis(liveData);

        setSelectedKpi((prev) => {
          if (!prev) return null;
          return liveData.find((k) => k.id === prev.id) || prev;
        });
      } catch (err) {
        // quiet fail for live polling
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isLive, loading, error]);

  const handleKpiClick = (kpi) => {
    setSelectedKpi(kpi);
  };

  if (loading) {
    return (
      <div className="dashboard">
        <Header isLive={false} />
        <div className="skeleton-wrapper" style={{ height: '200px' }}>
          <div className="skeleton skeleton-title"></div>
          <div className="skeleton skeleton-text"></div>
        </div>
        <div className="kpi-grid">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="skeleton-wrapper" style={{ minHeight: '200px' }}>
              <div className="skeleton skeleton-title"></div>
              <div className="skeleton skeleton-value"></div>
              <div className="skeleton skeleton-bar"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard">
        <Header isLive={false} />
        <div className="error-state">
          <AlertOctagon size={48} />
          <h3>Connection Error</h3>
          <p>{error}</p>
          <button className="retry-btn" onClick={fetchInitialData}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (kpis.length === 0) {
    return (
      <div className="dashboard">
        <Header isLive={false} />
        <div className="empty-state">
          <RefreshCw size={48} />
          <h3>No Data Available</h3>
          <p>There are no KPIs configured for this dashboard.</p>
        </div>
      </div>
    );
  }

  const totalKpis = kpis.length;
  const healthyKpis = kpis.filter((k) => k.status === 'healthy').length;
  const warningKpis = kpis.filter((k) => k.status === 'warning').length;
  const criticalKpis = kpis.filter((k) => k.status === 'critical').length;
  const activeAlerts = kpis.filter(
    (k) => k.status === 'critical' || k.status === 'warning'
  );

  return (
    <>
      <Header isLive={isLive} />
      <div className="dashboard">
        <SummaryCard
          total={totalKpis}
          healthy={healthyKpis}
          warning={warningKpis}
          critical={criticalKpis}
        />

        <AlertPanel alerts={activeAlerts} />

        <div className="kpi-grid">
          {kpis.map((kpi) => (
            <KpiCard
              key={kpi.id}
              kpi={kpi}
              onClick={handleKpiClick}
              isSelected={selectedKpi?.id === kpi.id}
            />
          ))}
        </div>

        <ChartSection kpi={selectedKpi} />
      </div>
    </>
  );
};

export default Dashboard;