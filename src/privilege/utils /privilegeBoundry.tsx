import type { RolesAndPrivilegeRegistry } from "./privilege-config";

interface PrivilegedProps {
  privileges?: RolesAndPrivilegeRegistry[];
  children: React.ReactNode;
}

function PrivilegeBoundry({ children }: PrivilegedProps) {
  const hasPrivilege = true;

  if (hasPrivilege) {
    return <>{children}</>;
  }
}

export default PrivilegeBoundry;
