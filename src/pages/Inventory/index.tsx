import { useState } from "react";

interface InventoryItem {
  id: number;
  name: string;
  sku: string;
  quantity: number;
  location: string;
  status: "available" | "low" | "out";
}

const mockInventory: InventoryItem[] = [
  { id: 1, name: "Wireless Headphones", sku: "WH-001", quantity: 125, location: "Warehouse A", status: "available" },
  { id: 2, name: "Smart Watch", sku: "SW-002", quantity: 8, location: "Warehouse B", status: "low" },
  { id: 3, name: "Laptop Stand", sku: "LS-003", quantity: 0, location: "Warehouse A", status: "out" },
  { id: 4, name: "USB Hub", sku: "UH-004", quantity: 67, location: "Warehouse C", status: "available" },
];

function Inventory() {
  const [items] = useState<InventoryItem[]>(mockInventory);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return { bg: "#dcfce7", text: "#15803d" };
      case "low":
        return { bg: "#fef3c7", text: "#d97706" };
      case "out":
        return { bg: "#fee2e2", text: "#dc2626" };
      default:
        return { bg: "#f3f4f6", text: "#6b7280" };
    }
  };

  return (
    <div style={{ padding: "24px" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "24px" }}>
        Inventory Management
      </h1>

      <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #e5e7eb" }}>
        <thead>
          <tr style={{ background: "#f9fafb" }}>
            <th style={{ padding: "12px", textAlign: "left" }}>Product</th>
            <th style={{ padding: "12px", textAlign: "left" }}>SKU</th>
            <th style={{ padding: "12px", textAlign: "right" }}>Quantity</th>
            <th style={{ padding: "12px", textAlign: "left" }}>Location</th>
            <th style={{ padding: "12px", textAlign: "center" }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const statusColor = getStatusColor(item.status);
            return (
              <tr key={item.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
                <td style={{ padding: "12px" }}>{item.name}</td>
                <td style={{ padding: "12px" }}>{item.sku}</td>
                <td style={{ padding: "12px", textAlign: "right" }}>{item.quantity}</td>
                <td style={{ padding: "12px" }}>{item.location}</td>
                <td style={{ padding: "12px", textAlign: "center" }}>
                  <span
                    style={{
                      padding: "4px 12px",
                      background: statusColor.bg,
                      color: statusColor.text,
                      borderRadius: "12px",
                      fontSize: "12px",
                    }}
                  >
                    {item.status}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Inventory;
