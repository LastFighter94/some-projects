import { Link, Outlet } from "@tanstack/react-router";

export function AdminLayout() {
  return (
    <div className="flex min-h-screen">
      <aside className="w-56 shrink-0 border-r p-4">
        <h2 className="mb-4 text-2xl font-semibold max-lg:text-[20px]">
          Admin
        </h2>
        <nav className="flex flex-col gap-2">
          <Link
            to="/admin"
            activeOptions={{ exact: true }}
            activeProps={{ className: "font-bold" }}
          >
            Dashboard
          </Link>
          <Link to="/admin/settings" activeProps={{ className: "font-bold" }}>
            Settings
          </Link>
        </nav>
      </aside>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}
