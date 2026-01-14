import type { FC } from "react";

import AccessDenied from "../../pages/pagenotfound/AccessDenied";
import type { AppPageName } from "../constant/page-info";
import { usePageAccess } from "../../privilege/hooks/usePageAccess";

interface RouteRendererProps {
  pageName: AppPageName;
  component: React.ReactNode;
}

export const RouteRenderer: FC<RouteRendererProps> = ({
  pageName,
  component,
}) => {
  const hasAccess = usePageAccess(pageName);
  if (!hasAccess) {
    return <AccessDenied />;
  }

  return <>{component}</>;
};
