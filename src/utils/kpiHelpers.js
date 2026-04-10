export const formatValue = (value, unit) => {
  if (value === undefined || value === null) return "N/A";

  if (unit === "currency") {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  }

  if (unit === "percentage") {
    return `${Number(value).toFixed(1)}%`;
  }

  if (unit === "time") {
    return `${Number(value).toFixed(1)} hrs`;
  }

  return new Intl.NumberFormat("en-IN").format(Math.round(value));
};

export const getTrendStats = (current, previous, goodDirection) => {
  if (!previous || previous === 0) {
    return { direction: "neutral", percent: 0, isGood: true };
  }

  const percent = Math.abs(((current - previous) / previous) * 100).toFixed(1);

  let direction = "neutral";
  if (current > previous) direction = "up";
  if (current < previous) direction = "down";

  let isGood = true;
  if (direction !== "neutral") {
    isGood = direction === goodDirection;
  }

  return { direction, percent, isGood };
};

export const formatRelativeTime = (isoDate) => {
  if (!isoDate) return "Just now";

  const diffInSeconds = Math.floor((new Date() - new Date(isoDate)) / 1000);

  if (diffInSeconds < 5) return "Just now";
  if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;

  return new Date(isoDate).toLocaleDateString("en-IN");
};