import type { AppPageName } from "../router/constant/page-info";

export const navItems: Array<{ key: AppPageName; icon: string }> = [
  { key: "DASHBOARD", icon: "📊" },
  { key: "AR_AGING", icon: "📈" },
  { key: "CUSTOMERS", icon: "👥" },
  { key: "PRODUCTS", icon: "📦" },
  { key: "ORDERS", icon: "🛒" },
  { key: "INVOICES", icon: "📄" },
  { key: "INVENTORY", icon: "📋" },
  { key: "ANALYTICS", icon: "📉" },
  { key: "TEAM_MEMBERS", icon: "👨‍💼" },
  { key: "SETTINGS", icon: "⚙️" },
];
