import { useEffect, type ReactNode } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { bootstrapSession, useSessionStore } from "@/entities/auth";
import { Loader } from "@/shared/ui/loader/loader";

export function RequireAuth({ children }: { children?: ReactNode }) {
  const status = useSessionStore((s) => s.status);
  const location = useLocation();

  useEffect(() => {
    if (status === "idle") {
      void bootstrapSession();
    }
  }, [status]);

  if (status === "idle" || status === "loading") {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <Loader size={28} />
      </div>
    );
  }

  if (status === "unauthenticated") {
    const next = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?next=${next}`} replace state={{ from: location }} />;
  }

  return <>{children ?? <Outlet />}</>;
}
