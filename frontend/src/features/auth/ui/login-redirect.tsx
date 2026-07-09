import { useEffect, type ReactNode } from "react";
import { Navigate, Outlet, useSearchParams } from "react-router-dom";
import { bootstrapSession, useSessionStore } from "@/entities/auth";
import { Loader } from "@/shared/ui/loader/loader";

export function LoginRedirectIfAuthed({ children }: { children?: ReactNode }) {
  const status = useSessionStore((s) => s.status);
  const [params] = useSearchParams();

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

  if (status === "authenticated") {
    const next = params.get("next");
    return <Navigate to={next || "/dropcatch"} replace />;
  }

  return <>{children ?? <Outlet />}</>;
}
