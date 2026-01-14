import { Route, Routes } from "react-router";
import Dashboard from "../pages/Dashboard";
import { routePath } from "./constant/page-info";
import ProtectedLayout from "./layout/ProtectedLayout";
import Login from "../pages/public/Login";
import PublicLayout from "./layout/PublicLayout";
import ARAging from "../pages/ARAging";
import Customers from "../pages/Customers";
import Settings from "../pages/Settings";
import Products from "../pages/Products";
import Orders from "../pages/Orders";
import Invoices from "../pages/Invoices";
import Analytics from "../pages/Analytics";
import Inventory from "../pages/Inventory";
import TeamMembers from "../pages/TeamMembers";
import { RouteRenderer } from "./component/RouteRenderer";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<ProtectedLayout />}>
        <Route
          index
          path={routePath("DASHBOARD")}
          element={
            <RouteRenderer pageName="DASHBOARD" component={<Dashboard />} />
          }
        />
        <Route
          path={routePath("AR_AGING")}
          element={
            <RouteRenderer pageName="AR_AGING" component={<ARAging />} />
          }
        />
        <Route
          path={routePath("CUSTOMERS")}
          element={
            <RouteRenderer pageName="CUSTOMERS" component={<Customers />} />
          }
        />
        <Route
          path={routePath("SETTINGS")}
          element={
            <RouteRenderer pageName="SETTINGS" component={<Settings />} />
          }
        />
        <Route
          path={routePath("PRODUCTS")}
          element={
            <RouteRenderer pageName="PRODUCTS" component={<Products />} />
          }
        />
        <Route
          path={routePath("ORDERS")}
          element={
            <RouteRenderer pageName="ORDERS" component={<Orders />} />
          }
        />
        <Route
          path={routePath("INVOICES")}
          element={
            <RouteRenderer pageName="INVOICES" component={<Invoices />} />
          }
        />
        <Route
          path={routePath("ANALYTICS")}
          element={
            <RouteRenderer pageName="ANALYTICS" component={<Analytics />} />
          }
        />
        <Route
          path={routePath("INVENTORY")}
          element={
            <RouteRenderer pageName="INVENTORY" component={<Inventory />} />
          }
        />
        <Route
          path={routePath("TEAM_MEMBERS")}
          element={
            <RouteRenderer pageName="TEAM_MEMBERS" component={<TeamMembers />} />
          }
        />
      </Route>
      <Route path="/" element={<PublicLayout />}>
        <Route path={routePath("LOGIN")} element={<Login />} />
      </Route>
    </Routes>
  );
};

export default AppRouter;
