export const mockKpis = [
  {
    id: "kpi_1",
    name: "Total Revenue",
    value: 1250000,
    target: 1500000,
    unit: "currency",
    previousValue: 1180000,
    category: "Finance",
    goodDirection: "up",
    history: Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0],
      value: Math.round(1050000 + Math.random() * 40000 + i * 9000),
    })),
  },
  {
    id: "kpi_2",
    name: "Conversion Rate",
    value: 4.8,
    target: 5.5,
    unit: "percentage",
    previousValue: 4.4,
    category: "Marketing",
    goodDirection: "up",
    history: Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0],
      value: Number((3.9 + Math.random() * 0.5 + i * 0.02).toFixed(1)),
    })),
  },
  {
    id: "kpi_3",
    name: "Customer Satisfaction",
    value: 92.4,
    target: 95,
    unit: "percentage",
    previousValue: 91.1,
    category: "Support",
    goodDirection: "up",
    history: Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0],
      value: Number((88 + Math.random() * 4 + i * 0.08).toFixed(1)),
    })),
  },
  {
    id: "kpi_4",
    name: "Active Users",
    value: 45200,
    target: 50000,
    unit: "number",
    previousValue: 43850,
    category: "Product",
    goodDirection: "up",
    history: Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0],
      value: Math.round(39500 + Math.random() * 2000 + i * 180),
    })),
  },
  {
    id: "kpi_5",
    name: "Ticket Resolution Time",
    value: 14.5,
    target: 12,
    unit: "time",
    previousValue: 15.8,
    category: "Support",
    goodDirection: "down",
    history: Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0],
      value: Number((18 - Math.random() * 1.2 - i * 0.12).toFixed(1)),
    })),
  },
  {
    id: "kpi_6",
    name: "Churn Rate",
    value: 3.2,
    target: 2.0,
    unit: "percentage",
    previousValue: 3.0,
    category: "Customer Success",
    goodDirection: "down",
    history: Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0],
      value: Number((2.2 + Math.random() * 0.4 + i * 0.02).toFixed(1)),
    })),
  },
];

export const processKpiData = (kpi) => {
  const percentToTarget =
    kpi.goodDirection === "down"
      ? (kpi.target / kpi.value) * 100
      : (kpi.value / kpi.target) * 100;

  let status = "healthy";
  if (percentToTarget < 75) {
    status = "critical";
  } else if (percentToTarget < 90) {
    status = "warning";
  }

  const currentDateStr = new Date().toISOString().split("T")[0];
  const history = [...kpi.history];
  const lastEntry = history[history.length - 1];

  if (lastEntry && lastEntry.date === currentDateStr) {
    lastEntry.value = kpi.value;
  } else {
    history.push({ date: currentDateStr, value: kpi.value });
  }

  return {
    ...kpi,
    status,
    percentToTarget: Math.min(100, Math.max(0, percentToTarget)),
    history,
    updatedAt: new Date().toISOString(),
  };
};