import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useNavigate, useLocation } from "react-router";
import {
  authenticationSelector,
  logoutHandler,
} from "../../store/authentication/authentication";
import { AppPage } from "../constant/page-info";
import { navItems } from "../../constants";

function ProtectedLayout() {
  const pageNavigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const authentication = useSelector(authenticationSelector);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  useEffect(() => {
    if (authentication.status === "authenticated") return;
    pageNavigate("/login");
  }, [pageNavigate, authentication]);

  if (authentication?.status !== "authenticated") {
    return null;
  }

  const isActive = (path: string) => location.pathname === path;
  function handleLogout() {
    sessionStorage.removeItem("auth-user");
    dispatch(logoutHandler());
    pageNavigate("/");
  }

  const AppSidebar = (
    <div
      style={{
        width: "260px",
        background: "#1f2937",
        color: "white",
        display: "flex",
        flexDirection: "column",
        boxShadow: "2px 0 5px rgba(0,0,0,0.1)",
      }}
    >
      <div
        style={{
          padding: "20px",
          borderBottom: "1px solid #374151",
          fontSize: "20px",
          fontWeight: "bold",
        }}
      >
        Growfin
      </div>

      <nav style={{ flex: 1, overflowY: "auto", padding: "16px 0" }}>
        {navItems.map((item) => {
          const pageData = AppPage[item.key];
          const active = isActive(pageData.path);
          const hovered = hoveredItem === item.key;

          return (
            <button
              key={item.key}
              onClick={() => pageNavigate(pageData.path)}
              onMouseEnter={() => setHoveredItem(item.key)}
              onMouseLeave={() => setHoveredItem(null)}
              style={{
                width: "100%",
                padding: "12px 20px",
                background: active
                  ? "#3b82f6"
                  : hovered
                  ? "#374151"
                  : "transparent",
                color: "white",
                border: "none",
                textAlign: "left",
                cursor: "pointer",
                fontSize: "14px",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                transition: "all 0.2s",
                fontWeight: active ? "600" : "normal",
              }}
            >
              <span style={{ fontSize: "18px" }}>{item.icon}</span>
              <span>{pageData.title}</span>
            </button>
          );
        })}
      </nav>

      <div
        style={{
          padding: "16px 20px",
          borderTop: "1px solid #374151",
          fontSize: "12px",
          color: "#9ca3af",
        }}
      >
        v1.0.0
      </div>
    </div>
  );

  const Header = (
    <div
      style={{
        width: "100%",
        height: "60px",
        borderBottom: "1px solid #e5e7eb",
        background: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      }}
    >
      <div style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937" }}>
        {Object.values(AppPage).find((page) => isActive(page.path))?.title ||
          "Dashboard"}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <button
          style={{
            padding: "8px 16px",
            background: "#ef4444",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "500",
          }}
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <div style={{ display: "flex", height: "100%" }}>
        {AppSidebar}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {Header}
          <div style={{ flex: 1, overflowY: "auto", background: "#f9fafb" }}>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProtectedLayout;
