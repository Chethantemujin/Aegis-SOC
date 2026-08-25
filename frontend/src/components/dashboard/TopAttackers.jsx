import { useEffect, useState } from "react";
import { getAttackers } from "../../services/api";

function TopAttackers() {
  const [attackers, setAttackers] = useState([]);

  const loadAttackers = async () => {
    try {
      const data = await getAttackers();
      setAttackers(data.slice(0, 10));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadAttackers();

    const interval = setInterval(loadAttackers, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        background: "#1F2937",
        borderRadius: "12px",
        padding: "20px",
        color: "white",
        height: "100%",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>Top Attackers</h2>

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
            <th
              style={{
                textAlign: "left",
                padding: "12px",
                width: "35%",
              }}
            >
              Source IP
            </th>

            <th
              style={{
                textAlign: "center",
                padding: "12px",
                width: "15%",
              }}
            >
              Count
            </th>

            <th
              style={{
                textAlign: "left",
                padding: "12px",
                width: "50%",
              }}
            >
              Attack Type
            </th>
          </tr>
        </thead>

        <tbody>
          {attackers.map((attacker) => (
            <tr
              key={attacker.ip}
              style={{
                borderBottom: "1px solid #374151",
              }}
            >
              <td
                style={{
                  padding: "12px",
                  fontFamily: "monospace",
                  color: "#60A5FA",
                }}
              >
                {attacker.ip}
              </td>

              <td
                style={{
                  textAlign: "center",
                  padding: "12px",
                }}
              >
                <span
                  style={{
                    background: "#2563EB",
                    color: "white",
                    padding: "4px 10px",
                    borderRadius: "20px",
                    fontWeight: "bold",
                    fontSize: "12px",
                  }}
                >
                  {attacker.count}
                </span>
              </td>

              <td
                style={{
                  padding: "12px",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
                title={attacker.attack_type}
              >
                {attacker.attack_type}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TopAttackers;