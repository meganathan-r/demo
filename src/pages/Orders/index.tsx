import { useState } from "react";

interface Order {
  id: number;
  orderNumber: string;
  customer: string;
  date: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  items: number;
  total: number;
}

const mockOrders: Order[] = [
  {
    id: 1,
    orderNumber: "ORD-2024-001",
    customer: "John Doe",
    date: "2024-01-15",
    status: "delivered",
    items: 3,
    total: 245.50,
  },
  {
    id: 2,
    orderNumber: "ORD-2024-002",
    customer: "Sarah Johnson",
    date: "2024-01-16",
    status: "shipped",
    items: 2,
    total: 189.99,
  },
  {
    id: 3,
    orderNumber: "ORD-2024-003",
    customer: "Michael Chen",
    date: "2024-01-16",
    status: "processing",
    items: 5,
    total: 532.75,
  },
  {
    id: 4,
    orderNumber: "ORD-2024-004",
    customer: "Emily Williams",
    date: "2024-01-17",
    status: "pending",
    items: 1,
    total: 79.99,
  },
  {
    id: 5,
    orderNumber: "ORD-2024-005",
    customer: "David Brown",
    date: "2024-01-17",
    status: "cancelled",
    items: 4,
    total: 358.00,
  },
  {
    id: 6,
    orderNumber: "ORD-2024-006",
    customer: "Jessica Martinez",
    date: "2024-01-18",
    status: "delivered",
    items: 2,
    total: 425.50,
  },
  {
    id: 7,
    orderNumber: "ORD-2024-007",
    customer: "Robert Taylor",
    date: "2024-01-18",
    status: "shipped",
    items: 3,
    total: 299.99,
  },
  {
    id: 8,
    orderNumber: "ORD-2024-008",
    customer: "Amanda White",
    date: "2024-01-19",
    status: "processing",
    items: 6,
    total: 678.25,
  },
];

function Orders() {
  const [orders] = useState<Order[]>(mockOrders);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "all" || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return { bg: "#dcfce7", text: "#15803d", border: "#86efac" };
      case "shipped":
        return { bg: "#dbeafe", text: "#1e40af", border: "#93c5fd" };
      case "processing":
        return { bg: "#fef3c7", text: "#d97706", border: "#fde68a" };
      case "pending":
        return { bg: "#f3f4f6", text: "#6b7280", border: "#d1d5db" };
      case "cancelled":
        return { bg: "#fee2e2", text: "#dc2626", border: "#fecaca" };
      default:
        return { bg: "#f3f4f6", text: "#6b7280", border: "#d1d5db" };
    }
  };

  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const processingOrders = orders.filter((o) => o.status === "processing").length;
  const shippedOrders = orders.filter((o) => o.status === "shipped").length;
  const totalRevenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);

  return (
    <div style={{ padding: "24px", maxWidth: "1400px", margin: "0 auto" }}>
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "8px" }}>
          Orders
        </h1>
        <p style={{ color: "#666", fontSize: "14px" }}>
          Track and manage all customer orders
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
            minWidth: "180px",
            padding: "20px",
            background: "#f0f9ff",
            borderRadius: "8px",
            border: "1px solid #bae6fd",
          }}
        >
          <p style={{ fontSize: "12px", color: "#0369a1", marginBottom: "8px" }}>
            Total Orders
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#0c4a6e" }}>
            {totalOrders}
          </p>
        </div>

        <div
          style={{
            flex: 1,
            minWidth: "180px",
            padding: "20px",
            background: "#fef3c7",
            borderRadius: "8px",
            border: "1px solid #fde68a",
          }}
        >
          <p style={{ fontSize: "12px", color: "#a16207", marginBottom: "8px" }}>
            Pending
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#713f12" }}>
            {pendingOrders}
          </p>
        </div>

        <div
          style={{
            flex: 1,
            minWidth: "180px",
            padding: "20px",
            background: "#fef3c7",
            borderRadius: "8px",
            border: "1px solid #fde68a",
          }}
        >
          <p style={{ fontSize: "12px", color: "#a16207", marginBottom: "8px" }}>
            Processing
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#713f12" }}>
            {processingOrders}
          </p>
        </div>

        <div
          style={{
            flex: 1,
            minWidth: "180px",
            padding: "20px",
            background: "#dbeafe",
            borderRadius: "8px",
            border: "1px solid #93c5fd",
          }}
        >
          <p style={{ fontSize: "12px", color: "#1e40af", marginBottom: "8px" }}>
            Shipped
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#1e3a8a" }}>
            {shippedOrders}
          </p>
        </div>

        <div
          style={{
            flex: 1,
            minWidth: "180px",
            padding: "20px",
            background: "#f0fdf4",
            borderRadius: "8px",
            border: "1px solid #bbf7d0",
          }}
        >
          <p style={{ fontSize: "12px", color: "#15803d", marginBottom: "8px" }}>
            Total Revenue
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#14532d" }}>
            ${totalRevenue.toLocaleString()}
          </p>
        </div>
      </div>

      <div
        style={{
          marginBottom: "24px",
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          placeholder="Search orders..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            flex: 1,
            minWidth: "250px",
            padding: "10px 16px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            fontSize: "14px",
          }}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{
            padding: "10px 16px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            fontSize: "14px",
          }}
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>

        <button
          style={{
            padding: "10px 20px",
            background: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: "500",
            cursor: "pointer",
          }}
        >
          Export
        </button>
      </div>

      <div
        style={{
          border: "1px solid #e5e7eb",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f9fafb", borderBottom: "1px solid #e5e7eb" }}>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "left",
                    fontSize: "12px",
                    fontWeight: "600",
                    color: "#6b7280",
                  }}
                >
                  Order Number
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "left",
                    fontSize: "12px",
                    fontWeight: "600",
                    color: "#6b7280",
                  }}
                >
                  Customer
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "left",
                    fontSize: "12px",
                    fontWeight: "600",
                    color: "#6b7280",
                  }}
                >
                  Date
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "center",
                    fontSize: "12px",
                    fontWeight: "600",
                    color: "#6b7280",
                  }}
                >
                  Status
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    fontSize: "12px",
                    fontWeight: "600",
                    color: "#6b7280",
                  }}
                >
                  Items
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    fontSize: "12px",
                    fontWeight: "600",
                    color: "#6b7280",
                  }}
                >
                  Total
                </th>
                <th
                  style={{
                    padding: "12px",
                    textAlign: "center",
                    fontSize: "12px",
                    fontWeight: "600",
                    color: "#6b7280",
                  }}
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => {
                const statusColor = getStatusColor(order.status);
                return (
                  <tr
                    key={order.id}
                    style={{
                      borderBottom: "1px solid #e5e7eb",
                      transition: "background-color 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor = "#f9fafb")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor = "white")
                    }
                  >
                    <td style={{ padding: "12px" }}>
                      <div style={{ fontWeight: "500", fontSize: "14px", color: "#1e40af" }}>
                        {order.orderNumber}
                      </div>
                    </td>
                    <td style={{ padding: "12px", fontSize: "14px" }}>
                      {order.customer}
                    </td>
                    <td style={{ padding: "12px", fontSize: "14px", color: "#6b7280" }}>
                      {new Date(order.date).toLocaleDateString()}
                    </td>
                    <td style={{ padding: "12px", textAlign: "center" }}>
                      <span
                        style={{
                          display: "inline-block",
                          padding: "4px 12px",
                          background: statusColor.bg,
                          color: statusColor.text,
                          border: `1px solid ${statusColor.border}`,
                          borderRadius: "12px",
                          fontSize: "12px",
                          fontWeight: "500",
                          textTransform: "capitalize",
                        }}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td
                      style={{
                        padding: "12px",
                        textAlign: "right",
                        fontSize: "14px",
                      }}
                    >
                      {order.items}
                    </td>
                    <td
                      style={{
                        padding: "12px",
                        textAlign: "right",
                        fontSize: "14px",
                        fontWeight: "500",
                      }}
                    >
                      ${order.total.toFixed(2)}
                    </td>
                    <td style={{ padding: "12px", textAlign: "center" }}>
                      <button
                        style={{
                          padding: "6px 12px",
                          background: "#eff6ff",
                          color: "#1e40af",
                          border: "1px solid #bfdbfe",
                          borderRadius: "6px",
                          fontSize: "12px",
                          fontWeight: "500",
                          cursor: "pointer",
                          marginRight: "4px",
                        }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && (
          <div
            style={{
              padding: "48px",
              textAlign: "center",
              color: "#6b7280",
            }}
          >
            <p style={{ fontSize: "16px", fontWeight: "500" }}>No orders found</p>
            <p style={{ fontSize: "14px", marginTop: "8px" }}>
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Orders;
