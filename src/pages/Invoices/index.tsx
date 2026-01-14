import { useState } from "react";

interface Invoice {
  id: number;
  invoiceNumber: string;
  customer: string;
  issueDate: string;
  dueDate: string;
  status: "paid" | "pending" | "overdue" | "draft";
  amount: number;
}

const mockInvoices: Invoice[] = [
  {
    id: 1,
    invoiceNumber: "INV-2024-001",
    customer: "Acme Corporation",
    issueDate: "2024-01-01",
    dueDate: "2024-01-31",
    status: "paid",
    amount: 15000,
  },
  {
    id: 2,
    invoiceNumber: "INV-2024-002",
    customer: "Tech Solutions Inc",
    issueDate: "2024-01-05",
    dueDate: "2024-02-04",
    status: "pending",
    amount: 24500,
  },
  {
    id: 3,
    invoiceNumber: "INV-2024-003",
    customer: "Global Industries",
    issueDate: "2023-12-15",
    dueDate: "2024-01-14",
    status: "overdue",
    amount: 32000,
  },
];

function Invoices() {
  const [invoices] = useState<Invoice[]>(mockInvoices);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return { bg: "#dcfce7", text: "#15803d" };
      case "pending":
        return { bg: "#fef3c7", text: "#d97706" };
      case "overdue":
        return { bg: "#fee2e2", text: "#dc2626" };
      default:
        return { bg: "#f3f4f6", text: "#6b7280" };
    }
  };

  return (
    <div style={{ padding: "24px" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "24px" }}>
        Invoices
      </h1>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f9fafb" }}>
            <th style={{ padding: "12px", textAlign: "left" }}>Invoice #</th>
            <th style={{ padding: "12px", textAlign: "left" }}>Customer</th>
            <th style={{ padding: "12px", textAlign: "left" }}>Due Date</th>
            <th style={{ padding: "12px", textAlign: "center" }}>Status</th>
            <th style={{ padding: "12px", textAlign: "right" }}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((invoice) => {
            const statusColor = getStatusColor(invoice.status);
            return (
              <tr key={invoice.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
                <td style={{ padding: "12px" }}>{invoice.invoiceNumber}</td>
                <td style={{ padding: "12px" }}>{invoice.customer}</td>
                <td style={{ padding: "12px" }}>
                  {new Date(invoice.dueDate).toLocaleDateString()}
                </td>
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
                    {invoice.status}
                  </span>
                </td>
                <td style={{ padding: "12px", textAlign: "right" }}>
                  ${invoice.amount.toLocaleString()}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Invoices;
