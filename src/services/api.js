import { mockKpis, processKpiData } from '../data/mockKpis';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Keep track of current state in memory
let currentDb = mockKpis.map(processKpiData);

export const getKpis = async () => {
  await delay(800); // Simulate network load
  return [...currentDb];
};

export const getLiveKpis = async () => {
  currentDb = currentDb.map(kpi => {
    // 30% chance to update a single KPI each tick
    if (Math.random() > 0.3) {
      const variation = kpi.value * 0.02; // max 2% swing
      const change = (Math.random() * variation * 2) - variation;
      let newValue = kpi.value + change;
      
      if (newValue < 0) newValue = 0;
      
      if (kpi.unit === 'number' || kpi.unit === 'currency') {
        newValue = Math.round(newValue);
      } else {
        newValue = Number(newValue.toFixed(2));
      }

      return processKpiData({ ...kpi, value: newValue });
    }
    return { ...kpi, updatedAt: new Date().toISOString() }; // Just touch timestamp
  });

  return [...currentDb];
};
