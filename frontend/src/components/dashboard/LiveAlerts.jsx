import { useEffect, useState } from "react";
import { getEvents } from "../../services/api";

function LiveAlerts() {
  const [alerts, setAlerts] = useState([]);

  const loadAlerts = async () => {
    try {
      const data = await getEvents();
      setAlerts(data.slice(0, 10));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadAlerts();
    const interval = setInterval(loadAlerts, 5000);
    return () => clearInterval(interval);
  }, []);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "CRIT":
        return "#DC2626"; // Red
      case "HIGH":
        return "#F97316"; // Orange
      case "MED":
        return "#EAB308"; // Yellow
      case "LOW":
        return "#22C55E"; // Green
      default:
        return "#6B7280"; // Gray
    }
  };

  return (
    <div
      style={{
        background: "#1F2937",
        borderRadius: "12px",
        padding: "20px",
        color: "white",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>Live Alerts</h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          tableLayout: "fixed",
        }}
      >
        <thead>
          <tr
            style={{
              borderBottom: "1px solid #374151",
              color: "#9CA3AF",
            }}
          >
            <th style={{ textAlign: "left", padding: "12px", width: "22%" }}>
              Time
            </th>

            <th style={{ textAlign: "left", padding: "12px", width: "12%" }}>
              Severity
            </th>

            <th style={{ textAlign: "left", padding: "12px", width: "18%" }}>
              Agent
            </th>

            <th style={{ textAlign: "left", padding: "12px", width: "33%" }}>
              Rule
            </th>

            <th style={{ textAlign: "left", padding: "12px", width: "15%" }}>
              Source IP
            </th>
          </tr>
        </thead>

        <tbody>
          {alerts.map((alert) => (
            <tr
              key={alert.id}
              style={{
                borderBottom: "1px solid #374151",
              }}
            >
              <td
                style={{
                  padding: "12px",
                  whiteSpace: "nowrap",
                  fontSize: "13px",
                }}
              >
                {new Date(alert.timestamp).toLocaleString()}
              </td>

              <td style={{ padding: "12px" }}>
                <span
                  style={{
                    background: getSeverityColor(alert.severity),
                    color: "white",
                    padding: "4px 10px",
                    borderRadius: "20px",
                    fontSize: "12px",
                    fontWeight: "bold",
                  }}
                >
                  {alert.severity}
                </span>
              </td>

              <td
                style={{
                  padding: "12px",
                  color: "#60A5FA",
                  fontWeight: 500,
                }}
              >
                {alert.agent}
              </td>

              <td
                style={{
                  padding: "12px",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
                title={alert.rule_name}
              >
                {alert.rule_name}
              </td>

              <td
                style={{
                  padding: "12px",
                  fontFamily: "monospace",
                }}
              >
                {alert.source_ip}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LiveAlerts;