import { useState } from "react";

interface TeamMember {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string;
  status: "active" | "away" | "offline";
}

const mockTeam: TeamMember[] = [
  { id: 1, name: "Alice Johnson", email: "alice@company.com", role: "Manager", department: "Sales", status: "active" },
  { id: 2, name: "Bob Smith", email: "bob@company.com", role: "Developer", department: "Engineering", status: "active" },
  { id: 3, name: "Carol White", email: "carol@company.com", role: "Designer", department: "Design", status: "away" },
  { id: 4, name: "David Lee", email: "david@company.com", role: "Analyst", department: "Finance", status: "offline" },
  { id: 5, name: "Emma Davis", email: "emma@company.com", role: "Support", department: "Customer Service", status: "active" },
];

function TeamMembers() {
  const [team] = useState<TeamMember[]>(mockTeam);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return { bg: "#dcfce7", text: "#15803d" };
      case "away":
        return { bg: "#fef3c7", text: "#d97706" };
      case "offline":
        return { bg: "#f3f4f6", text: "#6b7280" };
      default:
        return { bg: "#f3f4f6", text: "#6b7280" };
    }
  };

  return (
    <div style={{ padding: "24px" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "24px" }}>
        Team Members
      </h1>

      <div style={{ display: "grid", gap: "16px" }}>
        {team.map((member) => {
          const statusColor = getStatusColor(member.status);
          return (
            <div
              key={member.id}
              style={{
                padding: "20px",
                background: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <h3 style={{ fontSize: "16px", fontWeight: "600", marginBottom: "4px" }}>
                  {member.name}
                </h3>
                <p style={{ fontSize: "14px", color: "#6b7280", marginBottom: "4px" }}>
                  {member.email}
                </p>
                <p style={{ fontSize: "12px", color: "#9ca3af" }}>
                  {member.role} - {member.department}
                </p>
              </div>
              <span
                style={{
                  padding: "4px 12px",
                  background: statusColor.bg,
                  color: statusColor.text,
                  borderRadius: "12px",
                  fontSize: "12px",
                  fontWeight: "500",
                  textTransform: "capitalize",
                }}
              >
                {member.status}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TeamMembers;
