import { useEffect, useState } from "react";
import DashboardCard from "./DashboardCard";
import { getStats } from "../../services/api";

function DashboardCards() {
  const [stats, setStats] = useState({
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
    total_24h: 0,
    threats_blocked: 0,
  });

  const loadStats = async () => {
    try {
      const data = await getStats();
      setStats(data);
    } catch (error) {
      console.error("Error loading dashboard stats:", error);
    }
  };

  useEffect(() => {
    loadStats();

    const interval = setInterval(loadStats, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))",
        gap: "20px",
        marginBottom: "30px",
      }}
    >
      <DashboardCard
        title="Critical Alerts"
        value={stats.critical}
        color="#EF4444"
      />

      <DashboardCard
        title="High Alerts"
        value={stats.high}
        color="#F59E0B"
      />

      <DashboardCard
        title="Alerts (24 Hours)"
        value={stats.total_24h}
        color="#10B981"
      />

      <DashboardCard
        title="Threats Blocked"
        value={stats.threats_blocked}
        color="#3B82F6"
      />
    </div>
  );
}

export default DashboardCards;