import { type ReactNode } from "react";

interface PermissionGuardProps {
  permissions: string[];
  keys: string | string[];
  children: ReactNode;
  requireAll?: boolean;
}

export const PermissionGuard = (props: PermissionGuardProps) => {
  const { permissions, keys, children, requireAll = true } = props;
  const keysArray = Array.isArray(keys) ? keys : [keys];

  const hasAccess = requireAll
    ? keysArray.every((key) => permissions.includes(key))
    : keysArray.some((key) => permissions.includes(key));

  if (!hasAccess) return null;

  return <>{children}</>;
};
