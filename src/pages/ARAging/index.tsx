import { useState } from "react";

interface ARAgingData {
  id: number;
  customerName: string;
  invoiceNumber: string;
  totalAmount: number;
  current: number;
  days30: number;
  days60: number;
  days90: number;
  over90: number;
}

const mockARAgingData: ARAgingData[] = [
  {
    id: 1,
    customerName: "Acme Corporation",
    invoiceNumber: "INV-2024-001",
    totalAmount: 15000,
    current: 5000,
    days30: 5000,
    days60: 3000,
    days90: 2000,
    over90: 0,
  },
  {
    id: 2,
    customerName: "Tech Solutions Inc",
    invoiceNumber: "INV-2024-002",
    totalAmount: 24500,
    current: 10000,
    days30: 8000,
    days60: 4500,
    days90: 2000,
    over90: 0,
  },
  {
    id: 3,
    customerName: "Global Industries",
    invoiceNumber: "INV-2024-003",
    totalAmount: 32000,
    current: 0,
    days30: 12000,
    days60: 10000,
    days90: 8000,
    over90: 2000,
  },
  {
    id: 4,
    customerName: "Digital Ventures",
    invoiceNumber: "INV-2024-004",
    totalAmount: 18750,
    current: 18750,
    days30: 0,
    days60: 0,
    days90: 0,
    over90: 0,
  },
  {
    id: 5,
    customerName: "Smart Systems Ltd",
    invoiceNumber: "INV-2024-005",
    totalAmount: 12300,
    current: 7000,
    days30: 3300,
    days60: 2000,
    days90: 0,
    over90: 0,
  },
];

function ARAging() {
  const [data] = useState<ARAgingData[]>(mockARAgingData);
  const [selectedPeriod, setSelectedPeriod] = useState<string>("all");

  const calculateTotals = () => {
    return data.reduce(
      (acc, item) => ({
        total: acc.total + item.totalAmount,
        current: acc.current + item.current,
        days30: acc.days30 + item.days30,
        days60: acc.days60 + item.days60,
        days90: acc.days90 + item.days90,
        over90: acc.over90 + item.over90,
      }),
      { total: 0, current: 0, days30: 0, days60: 0, days90: 0, over90: 0 }
    );
  };

  const totals = calculateTotals();

  return (
    <div style={{ padding: "24px", maxWidth: "1400px", margin: "0 auto" }}>
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "8px" }}>
          AR Aging Report
        </h1>
        <p style={{ color: "#666", fontSize: "14px" }}>
          Track outstanding receivables by aging period
        </p>
      </div>

      <div
        style={{
          display: "flex",
          gap: "16px",
          marginBottom: "24px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            flex: 1,
            minWidth: "200px",
            padding: "20px",
            background: "#f0f9ff",
            borderRadius: "8px",
            border: "1px solid #bae6fd",
          }}
        >
          <p style={{ fontSize: "12px", color: "#0369a1", marginBottom: "8px" }}>
            Total Outstanding
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#0c4a6e" }}>
            ${totals.total.toLocaleString()}
          </p>
        </div>

        <div
          style={{
            flex: 1,
            minWidth: "200px",
            padding: "20px",
            background: "#f0fdf4",
            borderRadius: "8px",
            border: "1px solid #bbf7d0",
          }}
        >
          <p style={{ fontSize: "12px", color: "#15803d", marginBottom: "8px" }}>
            Current
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#14532d" }}>
            ${totals.current.toLocaleString()}
          </p>
        </div>

        <div
          style={{
            flex: 1,
            minWidth: "200px",
            padding: "20px",
            background: "#fefce8",
            borderRadius: "8px",
            border: "1px solid #fde047",
          }}
        >
          <p style={{ fontSize: "12px", color: "#a16207", marginBottom: "8px" }}>
            Over 60 Days
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#713f12" }}>
            ${(totals.days60 + totals.days90 + totals.over90).toLocaleString()}
          </p>
        </div>

        <div
          style={{
            flex: 1,
            minWidth: "200px",
            padding: "20px",
            background: "#fef2f2",
            borderRadius: "8px",
            border: "1px solid #fecaca",
          }}
        >
          <p style={{ fontSize: "12px", color: "#dc2626", marginBottom: "8px" }}>
            Over 90 Days
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#7f1d1d" }}>
            ${totals.over90.toLocaleString()}
          </p>
        </div>
      </div>

      <div
        style={{
          marginBottom: "16px",
          display: "flex",
          gap: "8px",
          alignItems: "center",
        }}
      >
        <label style={{ fontSize: "14px", fontWeight: "500" }}>Filter by:</label>
        <select
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            border: "1px solid #d1d5db",
            fontSize: "14px",
          }}
        >
          <option value="all">All Periods</option>
          <option value="current">Current</option>
          <option value="30">1-30 Days</option>
          <option value="60">31-60 Days</option>
          <option value="90">61-90 Days</option>
          <option value="over90">Over 90 Days</option>
        </select>
      </div>

      <div
        style={{
          overflowX: "auto",
          border: "1px solid #e5e7eb",
          borderRadius: "8px",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f9fafb", borderBottom: "1px solid #e5e7eb" }}>
              <th style={{ padding: "12px", textAlign: "left", fontSize: "12px", fontWeight: "600", color: "#6b7280" }}>
                Customer
              </th>
              <th style={{ padding: "12px", textAlign: "left", fontSize: "12px", fontWeight: "600", color: "#6b7280" }}>
                Invoice #
              </th>
              <th style={{ padding: "12px", textAlign: "right", fontSize: "12px", fontWeight: "600", color: "#6b7280" }}>
                Total
              </th>
              <th style={{ padding: "12px", textAlign: "right", fontSize: "12px", fontWeight: "600", color: "#6b7280" }}>
                Current
              </th>
              <th style={{ padding: "12px", textAlign: "right", fontSize: "12px", fontWeight: "600", color: "#6b7280" }}>
                1-30 Days
              </th>
              <th style={{ padding: "12px", textAlign: "right", fontSize: "12px", fontWeight: "600", color: "#6b7280" }}>
                31-60 Days
              </th>
              <th style={{ padding: "12px", textAlign: "right", fontSize: "12px", fontWeight: "600", color: "#6b7280" }}>
                61-90 Days
              </th>
              <th style={{ padding: "12px", textAlign: "right", fontSize: "12px", fontWeight: "600", color: "#6b7280" }}>
                Over 90 Days
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr
                key={item.id}
                style={{
                  borderBottom: "1px solid #e5e7eb",
                  transition: "background-color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f9fafb")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "white")}
              >
                <td style={{ padding: "12px", fontSize: "14px" }}>{item.customerName}</td>
                <td style={{ padding: "12px", fontSize: "14px", color: "#6b7280" }}>
                  {item.invoiceNumber}
                </td>
                <td style={{ padding: "12px", textAlign: "right", fontSize: "14px", fontWeight: "500" }}>
                  ${item.totalAmount.toLocaleString()}
                </td>
                <td style={{ padding: "12px", textAlign: "right", fontSize: "14px" }}>
                  ${item.current.toLocaleString()}
                </td>
                <td style={{ padding: "12px", textAlign: "right", fontSize: "14px" }}>
                  ${item.days30.toLocaleString()}
                </td>
                <td style={{ padding: "12px", textAlign: "right", fontSize: "14px" }}>
                  ${item.days60.toLocaleString()}
                </td>
                <td style={{ padding: "12px", textAlign: "right", fontSize: "14px" }}>
                  ${item.days90.toLocaleString()}
                </td>
                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    fontSize: "14px",
                    color: item.over90 > 0 ? "#dc2626" : "inherit",
                    fontWeight: item.over90 > 0 ? "600" : "normal",
                  }}
                >
                  ${item.over90.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr style={{ background: "#f9fafb", fontWeight: "600" }}>
              <td colSpan={2} style={{ padding: "12px", fontSize: "14px" }}>
                Total
              </td>
              <td style={{ padding: "12px", textAlign: "right", fontSize: "14px" }}>
                ${totals.total.toLocaleString()}
              </td>
              <td style={{ padding: "12px", textAlign: "right", fontSize: "14px" }}>
                ${totals.current.toLocaleString()}
              </td>
              <td style={{ padding: "12px", textAlign: "right", fontSize: "14px" }}>
                ${totals.days30.toLocaleString()}
              </td>
              <td style={{ padding: "12px", textAlign: "right", fontSize: "14px" }}>
                ${totals.days60.toLocaleString()}
              </td>
              <td style={{ padding: "12px", textAlign: "right", fontSize: "14px" }}>
                ${totals.days90.toLocaleString()}
              </td>
              <td style={{ padding: "12px", textAlign: "right", fontSize: "14px", color: "#dc2626" }}>
                ${totals.over90.toLocaleString()}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

export default ARAging;
