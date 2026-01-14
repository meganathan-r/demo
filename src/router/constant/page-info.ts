import {
  RolesAndPrivileges,
  type RolesAndPrivilegeRegistry,
} from "../../privilege/utils /privilege-config";

export type AppPageName =
  | "DASHBOARD"
  | "LOGIN"
  | "AR_AGING"
  | "CUSTOMERS"
  | "SETTINGS"
  | "PRODUCTS"
  | "ORDERS"
  | "INVOICES"
  | "ANALYTICS"
  | "INVENTORY"
  | "TEAM_MEMBERS";

export interface AppPageData {
  path: string;
  routePath: string;
  title: string;
  privilege: RolesAndPrivilegeRegistry[];
  backlinks: AppPageName[];
}

export const PrivilegeForPage: Record<
  AppPageName,
  RolesAndPrivilegeRegistry[]
> = Object.freeze({
  DASHBOARD: [RolesAndPrivileges.VIEW_DASHBOARD],
  AR_AGING: [RolesAndPrivileges.VIEW_AR_AGING],
  CUSTOMERS: [RolesAndPrivileges.VIEW_CUSTOMERS],
  PRODUCTS: [RolesAndPrivileges.VIEW_PRODUCTS],
  ORDERS: [RolesAndPrivileges.VIEW_ORDERS],
  INVOICES: [RolesAndPrivileges.VIEW_INVOICES],
  INVENTORY: [RolesAndPrivileges.VIEW_INVENTORY],
  ANALYTICS: [RolesAndPrivileges.VIEW_ANALYTICS],
  TEAM_MEMBERS: [RolesAndPrivileges.VIEW_TEAM_MEMBERS],
  SETTINGS: [RolesAndPrivileges.VIEW_SETTINGS],
  LOGIN: [],
});

export const AppPage: Record<AppPageName, AppPageData> = Object.freeze({
  DASHBOARD: {
    path: "/dashboard",
    routePath: "dashboard",
    title: "Dashboard",
    privilege: PrivilegeForPage.DASHBOARD,
    backlinks: [],
  },
  LOGIN: {
    path: "/login",
    routePath: "login",
    title: "Login",
    privilege: PrivilegeForPage.LOGIN,
    backlinks: [],
  },
  AR_AGING: {
    path: "/ar-aging",
    routePath: "ar-aging",
    title: "AR Aging",
    privilege: PrivilegeForPage.AR_AGING,
    backlinks: ["DASHBOARD"],
  },
  CUSTOMERS: {
    path: "/customers",
    routePath: "customers",
    title: "All Customers",
    privilege: PrivilegeForPage.CUSTOMERS,
    backlinks: ["DASHBOARD"],
  },
  SETTINGS: {
    path: "/settings",
    routePath: "settings",
    title: "Settings",
    privilege: PrivilegeForPage.SETTINGS,
    backlinks: ["DASHBOARD"],
  },
  PRODUCTS: {
    path: "/products",
    routePath: "products",
    title: "Products",
    privilege: PrivilegeForPage.PRODUCTS,
    backlinks: ["DASHBOARD"],
  },
  ORDERS: {
    path: "/orders",
    routePath: "orders",
    title: "Orders",
    privilege: PrivilegeForPage.ORDERS,
    backlinks: ["DASHBOARD"],
  },
  INVOICES: {
    path: "/invoices",
    routePath: "invoices",
    title: "Invoices",
    privilege: PrivilegeForPage.INVOICES,
    backlinks: ["DASHBOARD"],
  },
  ANALYTICS: {
    path: "/analytics",
    routePath: "analytics",
    title: "Analytics",
    privilege: PrivilegeForPage.ANALYTICS,
    backlinks: ["DASHBOARD"],
  },
  INVENTORY: {
    path: "/inventory",
    routePath: "inventory",
    title: "Inventory",
    privilege: PrivilegeForPage.INVENTORY,
    backlinks: ["DASHBOARD"],
  },
  TEAM_MEMBERS: {
    path: "/team-members",
    routePath: "team-members",
    title: "Team Members",
    privilege: PrivilegeForPage.TEAM_MEMBERS,
    backlinks: ["DASHBOARD"],
  },
});

export function routePath(page: AppPageName) {
  return AppPage[page]?.routePath || "";
}

export function pageInfo(page: AppPageName) {
  return AppPage[page];
}
