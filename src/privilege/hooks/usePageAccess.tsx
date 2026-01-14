import { type AppPageName, pageInfo } from "../../router/constant/page-info";
import { useSelector } from "react-redux";
import { authenticationSelector } from "../../store/authentication/authentication";
import { useMemo } from "react";

export function usePageAccess(page: AppPageName): boolean {
  const pagePrivilege = pageInfo(page)?.privilege;
  const { privilege: userPrivilege } = useSelector(authenticationSelector);
  const hasAccess = useMemo(() => {
    if (!pagePrivilege || pagePrivilege.length === 0) {
      return true;
    }
    if (!userPrivilege || userPrivilege.length === 0) {
      return false;
    }
    return pagePrivilege.every((privilege) =>
      userPrivilege.includes(privilege)
    );
  }, [pagePrivilege, userPrivilege]);
  return hasAccess;
}
