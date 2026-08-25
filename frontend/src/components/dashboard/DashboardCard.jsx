function DashboardCard({ title, value, color }) {
  return (
    <div
      style={{
        background: "#1F2937",
        borderRadius: "12px",
        padding: "20px",
        color: "white",
        borderLeft: `5px solid ${color}`,
        minWidth: "220px",
      }}
    >
      <h4 style={{ color: "#9CA3AF", marginBottom: "10px" }}>{title}</h4>

      <h2>{value}</h2>
    </div>
  );
}

export default DashboardCard;