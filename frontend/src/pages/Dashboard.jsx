import DashboardCards from "../components/dashboard/DashboardCards";
import LiveAlerts from "../components/dashboard/LiveAlerts";
import TopAttackers from "../components/dashboard/TopAttackers";
import AlertTrendChart from "../components/dashboard/AlertTrendChart";
import RecentCritical from "../components/dashboard/RecentCritical";

function Dashboard() {
  return (
    <div>
      <h1 style={{ marginBottom: "30px" }}>
        Dashboard
      </h1>

      <DashboardCards />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <LiveAlerts />

        <TopAttackers />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "20px",
        }}
      >
        <AlertTrendChart />

        <RecentCritical />
      </div>
    </div>
  );
}

export default Dashboard;