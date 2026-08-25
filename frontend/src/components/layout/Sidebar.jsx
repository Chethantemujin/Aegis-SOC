import {
  LayoutDashboard,
  ShieldAlert,
  BarChart3,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuStyle = ({ isActive }) => ({
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px",
    borderRadius: "8px",
    textDecoration: "none",
    color: "white",
    backgroundColor: isActive ? "#2563eb" : "transparent",
    transition: "0.2s",
    fontWeight: isActive ? "600" : "400",
  });

  return (
    <div
      style={{
        width: "250px",
        background: "#111827",
        color: "white",
        padding: "20px",
        height: "100vh",
      }}
    >
      <h2 style={{ marginBottom: "40px" }}>AEGIS</h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        <NavLink to="/" style={menuStyle}>
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink to="/alerts" style={menuStyle}>
          <ShieldAlert size={20} />
          Alerts
        </NavLink>

        <NavLink to="/analytics" style={menuStyle}>
          <BarChart3 size={20} />
          Analytics
        </NavLink>
      </div>
    </div>
  );
}

export default Sidebar;