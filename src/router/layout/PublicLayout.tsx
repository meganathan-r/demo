import { useEffect } from "react";
import { useSelector } from "react-redux";
import { Outlet, useNavigate } from "react-router";
import { authenticationSelector } from "../../store/authentication/authentication";

function PublicLayout() {
  const pageNavigate = useNavigate();
  const authentication = useSelector(authenticationSelector);
  useEffect(() => {
    if (authentication?.status === "authenticated") {
      pageNavigate("/");
    }
  }, [authentication, pageNavigate]);

  if (authentication?.status === "authenticated") return null;
  return <Outlet />;
}

export default PublicLayout;
