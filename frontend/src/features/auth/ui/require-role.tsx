import { useEffect, type ReactNode } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { type Role, useCurrentUser } from "@/entities/auth";
import { useNotifyStore } from "@/shared/model/notify.store";

type Props = {
  roles: Role[];
  fallback?: string;
  children?: ReactNode;
};

export function RequireRole({ roles, fallback = "/dropcatch", children }: Props) {
  const user = useCurrentUser();
  const allowed = Boolean(user && roles.includes(user.role));

  useEffect(() => {
    if (user && !allowed) {
      useNotifyStore.getState().show({
        type: "error",
        title: "Access denied",
        message: "You don't have access to this section",
      });
    }
  }, [user, allowed]);

  if (!user) return null;
  if (!allowed) return <Navigate to={fallback} replace />;

  return <>{children ?? <Outlet />}</>;
}
