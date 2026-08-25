import { useEffect, useState } from "react";
import { getEvents } from "../../services/api";

function RecentCritical() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const data = await getEvents();

        setAlerts(
          data
            .filter((a) => a.severity === "CRIT")
            .slice(0, 5)
        );
      } catch (err) {
        console.error(err);
      }
    }

    load();

    const interval = setInterval(load, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        background: "#1F2937",
        color: "white",
        padding: "20px",
        borderRadius: "12px",
        height: "100%",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>
        Recent Critical Alerts
      </h2>

      {alerts.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            color: "#9CA3AF",
            marginTop: "50px",
          }}
        >
          No critical alerts detected.
        </div>
      ) : (
        alerts.map((a) => (
          <div
            key={a.id}
            style={{
              borderBottom: "1px solid #374151",
              padding: "15px 0",
            }}
          >
            <div
              style={{
                display: "inline-block",
                background: "#DC2626",
                padding: "4px 10px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "bold",
                marginBottom: "10px",
              }}
            >
              CRITICAL
            </div>

            <div
              style={{
                fontWeight: "600",
                marginBottom: "8px",
              }}
            >
              {a.rule_name}
            </div>

            <div
              style={{
                color: "#60A5FA",
                fontSize: "14px",
                marginBottom: "4px",
              }}
            >
              Agent: {a.agent}
            </div>

            <div
              style={{
                color: "#9CA3AF",
                fontFamily: "monospace",
                fontSize: "13px",
              }}
            >
              Source: {a.source_ip}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default RecentCritical;