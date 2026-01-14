import { useState } from "react";

interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: "active" | "inactive" | "pending";
  totalOrders: number;
  totalSpent: number;
  joinedDate: string;
}

const mockCustomers: Customer[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@acme.com",
    phone: "+1 (555) 123-4567",
    company: "Acme Corporation",
    status: "active",
    totalOrders: 24,
    totalSpent: 45600,
    joinedDate: "2023-01-15",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah.j@techsolutions.com",
    phone: "+1 (555) 234-5678",
    company: "Tech Solutions Inc",
    status: "active",
    totalOrders: 18,
    totalSpent: 32400,
    joinedDate: "2023-03-22",
  },
  {
    id: 3,
    name: "Michael Chen",
    email: "m.chen@globalind.com",
    phone: "+1 (555) 345-6789",
    company: "Global Industries",
    status: "inactive",
    totalOrders: 12,
    totalSpent: 18900,
    joinedDate: "2023-02-10",
  },
  {
    id: 4,
    name: "Emily Williams",
    email: "emily.w@digitalventures.io",
    phone: "+1 (555) 456-7890",
    company: "Digital Ventures",
    status: "active",
    totalOrders: 31,
    totalSpent: 58200,
    joinedDate: "2022-11-05",
  },
  {
    id: 5,
    name: "David Brown",
    email: "d.brown@smartsys.com",
    phone: "+1 (555) 567-8901",
    company: "Smart Systems Ltd",
    status: "pending",
    totalOrders: 3,
    totalSpent: 4500,
    joinedDate: "2024-01-08",
  },
  {
    id: 6,
    name: "Jessica Martinez",
    email: "jessica.m@innovatetech.com",
    phone: "+1 (555) 678-9012",
    company: "Innovate Tech",
    status: "active",
    totalOrders: 27,
    totalSpent: 41300,
    joinedDate: "2023-06-18",
  },
  {
    id: 7,
    name: "Robert Taylor",
    email: "r.taylor@futuresys.com",
    phone: "+1 (555) 789-0123",
    company: "Future Systems",
    status: "active",
    totalOrders: 15,
    totalSpent: 28700,
    joinedDate: "2023-08-25",
  },
  {
    id: 8,
    name: "Amanda White",
    email: "amanda.w@cloudnine.com",
    phone: "+1 (555) 890-1234",
    company: "Cloud Nine Solutions",
    status: "inactive",
    totalOrders: 8,
    totalSpent: 12400,
    joinedDate: "2023-04-12",
  },
];

function Customers() {
  const [customers] = useState<Customer[]>(mockCustomers);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.company.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "all" || customer.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return { bg: "#dcfce7", text: "#15803d", border: "#86efac" };
      case "inactive":
        return { bg: "#fee2e2", text: "#dc2626", border: "#fecaca" };
      case "pending":
        return { bg: "#fef3c7", text: "#d97706", border: "#fde68a" };
      default:
        return { bg: "#f3f4f6", text: "#6b7280", border: "#d1d5db" };
    }
  };

  const totalCustomers = customers.length;
  const activeCustomers = customers.filter((c) => c.status === "active").length;
  const totalRevenue = customers.reduce((sum, c) => sum + c.totalSpent, 0);

  return (
    <div style={{ padding: "24px", maxWidth: "1400px", margin: "0 auto" }}>
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "8px" }}>
          All Customers
        </h1>
        <p style={{ color: "#666", fontSize: "14px" }}>
          Manage and view all customer information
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
            Total Customers
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#0c4a6e" }}>
            {totalCustomers}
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
            Active Customers
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#14532d" }}>
            {activeCustomers}
          </p>
        </div>

        <div
          style={{
            flex: 1,
            minWidth: "200px",
            padding: "20px",
            background: "#faf5ff",
            borderRadius: "8px",
            border: "1px solid #e9d5ff",
          }}
        >
          <p style={{ fontSize: "12px", color: "#7c3aed", marginBottom: "8px" }}>
            Total Revenue
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#5b21b6" }}>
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
          placeholder="Search customers..."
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
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="pending">Pending</option>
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
          Add Customer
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
                  Contact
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
                  Company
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
                  Orders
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
                  Total Spent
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
                  Joined
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer) => {
                const statusColor = getStatusColor(customer.status);
                return (
                  <tr
                    key={customer.id}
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
                      <div style={{ fontWeight: "500", fontSize: "14px" }}>
                        {customer.name}
                      </div>
                    </td>
                    <td style={{ padding: "12px" }}>
                      <div style={{ fontSize: "14px", color: "#6b7280" }}>
                        {customer.email}
                      </div>
                      <div style={{ fontSize: "12px", color: "#9ca3af" }}>
                        {customer.phone}
                      </div>
                    </td>
                    <td style={{ padding: "12px", fontSize: "14px" }}>
                      {customer.company}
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
                        {customer.status}
                      </span>
                    </td>
                    <td
                      style={{
                        padding: "12px",
                        textAlign: "right",
                        fontSize: "14px",
                        fontWeight: "500",
                      }}
                    >
                      {customer.totalOrders}
                    </td>
                    <td
                      style={{
                        padding: "12px",
                        textAlign: "right",
                        fontSize: "14px",
                        fontWeight: "500",
                      }}
                    >
                      ${customer.totalSpent.toLocaleString()}
                    </td>
                    <td
                      style={{
                        padding: "12px",
                        fontSize: "14px",
                        color: "#6b7280",
                      }}
                    >
                      {new Date(customer.joinedDate).toLocaleDateString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredCustomers.length === 0 && (
          <div
            style={{
              padding: "48px",
              textAlign: "center",
              color: "#6b7280",
            }}
          >
            <p style={{ fontSize: "16px", fontWeight: "500" }}>
              No customers found
            </p>
            <p style={{ fontSize: "14px", marginTop: "8px" }}>
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Customers;
