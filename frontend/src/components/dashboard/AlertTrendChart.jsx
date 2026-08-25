import { useEffect, useState } from "react";
import { getHourlyChart } from "../../services/api";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function AlertTrendChart() {
  const [chartData, setChartData] = useState([]);

  const loadChart = async () => {
    try {
      const data = await getHourlyChart();

      // Convert [0,2,5,...] into [{hour:"00",count:0}, ...]
      const formatted = data.map((count, index) => ({
        hour: index.toString().padStart(2, "0"),
        count,
      }));

      setChartData(formatted);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadChart();

    const interval = setInterval(loadChart, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        background: "#1F2937",
        borderRadius: "12px",
        padding: "20px",
        color: "white",
        height: "340px",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>
        Alert Trend (24 Hours)
      </h2>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={chartData}>
          <CartesianGrid
            stroke="#374151"
            strokeDasharray="3 3"
          />

          <XAxis
            dataKey="hour"
            stroke="#9CA3AF"
          />

          <YAxis
            stroke="#9CA3AF"
            allowDecimals={false}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "#111827",
              border: "none",
              borderRadius: "8px",
              color: "#fff",
            }}
          />

          <Line
            type="monotone"
            dataKey="count"
            stroke="#3B82F6"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AlertTrendChart;