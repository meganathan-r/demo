import { useState } from "react";

function Analytics() {
  const [timeframe, setTimeframe] = useState("month");

  const stats = {
    revenue: 158400,
    orders: 1247,
    customers: 892,
    growth: 12.5,
  };

  return (
    <div style={{ padding: "24px" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "24px" }}>
        Analytics Dashboard
      </h1>

      <div style={{ display: "flex", gap: "16px", marginBottom: "24px" }}>
        <div style={{ flex: 1, padding: "20px", background: "#f0f9ff", borderRadius: "8px" }}>
          <p style={{ fontSize: "12px", color: "#0369a1", marginBottom: "8px" }}>
            Total Revenue
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>
            ${stats.revenue.toLocaleString()}
          </p>
          <p style={{ fontSize: "12px", color: "#15803d", marginTop: "4px" }}>
            +{stats.growth}% from last {timeframe}
          </p>
        </div>

        <div style={{ flex: 1, padding: "20px", background: "#f0fdf4", borderRadius: "8px" }}>
          <p style={{ fontSize: "12px", color: "#15803d", marginBottom: "8px" }}>
            Total Orders
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>{stats.orders}</p>
        </div>

        <div style={{ flex: 1, padding: "20px", background: "#faf5ff", borderRadius: "8px" }}>
          <p style={{ fontSize: "12px", color: "#7c3aed", marginBottom: "8px" }}>
            Total Customers
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>{stats.customers}</p>
        </div>
      </div>

      <div style={{ marginBottom: "16px" }}>
        <select
          value={timeframe}
          onChange={(e) => setTimeframe(e.target.value)}
          style={{
            padding: "8px 12px",
            border: "1px solid #d1d5db",
            borderRadius: "6px",
          }}
        >
          <option value="week">Last Week</option>
          <option value="month">Last Month</option>
          <option value="quarter">Last Quarter</option>
          <option value="year">Last Year</option>
        </select>
      </div>
    </div>
  );
}

export default Analytics;
