/* eslint-disable react-refresh/only-export-components */
import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";
import React, { Suspense } from "react";

import { AppLayout } from "@/app/layouts/app-layout";
import { AuthLayout } from "@/app/layouts/auth-layout";
import { Loader } from "@/shared/ui/loader/loader";
import { NotFoundPage } from "@/pages/not-found/ui/not-found-page";
import { SearchIndexRedirect } from "@/pages/search/ui/search-index-redirect";
import { RouterErrorPage } from "./error-page";
import { RequireAuth, RequireRole, LoginRedirectIfAuthed } from "@/features/auth";

const SearchPage = React.lazy(() => import("@/pages/search/ui/search-page"));

const AllDomainsLayout = React.lazy(() =>
  import("@/pages/search/ui/all-domains-layout").then((m) => ({ default: m.AllDomainsLayout })),
);

const AllDatabasePage = React.lazy(() => import("@/pages/search/ui/all-database-page"));

const ParserDatabasePage = React.lazy(() => import("@/pages/search/ui/parser-database-page"));

const AhrefsDatabasePage = React.lazy(() => import("@/pages/search/ui/ahrefs-database-page"));

const SearchDetails = React.lazy(() =>
  import("@/pages/search/ui/search-routes").then((m) => ({ default: m.SearchDetails })),
);

const UploadPage = React.lazy(() => import("@/pages/upload/ui/upload-page"));
const UploadHistoryPage = React.lazy(() => import("@/pages/upload-history/ui/upload-history-page"));
const UploadHistoryDetailPage = React.lazy(
  () => import("@/pages/upload-history-detail/ui/upload-history-detail-page"),
);

const BlacklistUploadPage = React.lazy(
  () => import("@/pages/blacklist-upload/ui/blacklist-upload-page"),
);
const LoginPage = React.lazy(() => import("@/pages/login/ui/login-page"));
const DropcatchPage = React.lazy(() => import("@/pages/dropcatch/ui/dropcatch-page"));

const FiltersPipelinePage = React.lazy(
  () => import("@/pages/filters-pipeline/ui/filters-pipeline-page"),
);

const ModulesPage = React.lazy(() => import("@/pages/modules/ul/modules-page"));

const ProxySettingsPage = React.lazy(() => import("@/pages/proxy-settings/ui/proxy-settings"));

const ParserSettingsPage = React.lazy(
  () => import("@/pages/parser-settings/ui/parser-settings-page"),
);

const SettingsPage = React.lazy(() => import("@/pages/settings/ui/settings-page"));

const CheckErrorsPage = React.lazy(() => import("@/pages/check-errors/ui/check-errors-page"));

const NotificationsPage = React.lazy(() => import("@/pages/settings/ui/notifications-page"));

const LimitsPage = React.lazy(() => import("@/pages/settings/ui/limits-page"));

const UsersPage = React.lazy(() => import("@/pages/users/ui/users-page"));

const ProfilePage = React.lazy(() => import("@/pages/profile/ui/profile-page"));

const AuctionModuleLayout = React.lazy(() => import("@/pages/auction/ui/auction-module-layout"));
const AuctionSourcesListPage = React.lazy(
  () => import("@/pages/auction/ui/auction-sources-list-page"),
);
const AuctionSourceDetailPage = React.lazy(
  () => import("@/pages/auction/ui/auction-source-detail-page"),
);
const AuctionRunsPage = React.lazy(() => import("@/pages/auction/ui/auction-runs-page"));
const AuctionMatchesPage = React.lazy(() => import("@/pages/auction/ui/auction-matches-page"));

const Fallback = (
  <div className="flex min-h-[35vh] w-full items-center justify-center rounded-2xl border bg-card p-4">
    <Loader />
  </div>
);

const LoginPageElement = {
  handle: { title: "Login" },
  errorElement: <RouterErrorPage />,
  ErrorBoundary: RouterErrorPage,
  element: (
    <Suspense fallback={Fallback}>
      <LoginRedirectIfAuthed>
        <LoginPage />
      </LoginRedirectIfAuthed>
    </Suspense>
  ),
};

export const router = createBrowserRouter([
  // ---------- AUTH ROOT ----------
  {
    element: <AuthLayout />,
    errorElement: <RouterErrorPage />,
    ErrorBoundary: RouterErrorPage,
    children: [
      { ...LoginPageElement, path: "/login" },
      { ...LoginPageElement, path: "/auth/callback" },

      { handle: { title: "NOT FOUND" }, path: "*", element: <NotFoundPage /> },
    ],
  },

  // ---------- APP ROOT ----------
  {
    element: (
      <RequireAuth>
        <AppLayout />
      </RequireAuth>
    ),
    errorElement: <RouterErrorPage />,
    ErrorBoundary: RouterErrorPage,
    children: [
      { path: "/", element: <Navigate to="/dropcatch" replace /> },

      {
        handle: { title: "All Domains" },
        path: "/search",
        element: (
          <Suspense fallback={Fallback}>
            <SearchPage />
          </Suspense>
        ),
        children: [
          { index: true, element: <SearchIndexRedirect /> },
          {
            element: (
              <RequireRole roles={["super_admin"]}>
                <Suspense fallback={Fallback}>
                  <AllDomainsLayout />
                </Suspense>
              </RequireRole>
            ),
            children: [
              {
                handle: { title: "All Database" },
                path: "all-database",
                element: (
                  <Suspense fallback={Fallback}>
                    <AllDatabasePage />
                  </Suspense>
                ),
              },
              {
                handle: { title: "Parser Database" },
                path: "parser",
                element: (
                  <Suspense fallback={Fallback}>
                    <ParserDatabasePage />
                  </Suspense>
                ),
              },
              {
                handle: { title: "Ahrefs Upload Database" },
                path: "ahrefs",
                element: (
                  <Suspense fallback={Fallback}>
                    <AhrefsDatabasePage />
                  </Suspense>
                ),
              },
            ],
          },

          {
            handle: { title: "Domain" },
            path: ":domainId",
            element: (
              <Suspense fallback={Fallback}>
                <SearchDetails />
              </Suspense>
            ),
          },
        ],
      },

      {
        handle: { title: "Upload" },
        path: "/download",
        element: (
          <RequireRole roles={["super_admin", "team_admin", "user"]}>
            <Suspense fallback={Fallback}>
              <UploadPage />
            </Suspense>
          </RequireRole>
        ),
      },
      {
        handle: { title: "Upload history" },
        path: "/download/history",
        element: (
          <RequireRole roles={["super_admin", "team_admin", "user"]}>
            <Suspense fallback={Fallback}>
              <UploadHistoryPage />
            </Suspense>
          </RequireRole>
        ),
      },
      {
        handle: { title: "Upload" },
        path: "/download/history/:id",
        element: (
          <RequireRole roles={["super_admin", "team_admin", "user"]}>
            <Suspense fallback={Fallback}>
              <UploadHistoryDetailPage />
            </Suspense>
          </RequireRole>
        ),
      },
      {
        handle: { title: "Blacklist" },
        path: "/download/blacklist",
        element: (
          <RequireRole roles={["super_admin", "team_admin", "user"]}>
            <Suspense fallback={Fallback}>
              <BlacklistUploadPage />
            </Suspense>
          </RequireRole>
        ),
      },

      {
        handle: { title: "DropCatch" },
        path: "/dropcatch",
        element: (
          <Suspense fallback={Fallback}>
            <Outlet />
          </Suspense>
        ),
        children: [
          { index: true, element: <Navigate to="dashboard" replace /> },
          { path: "not-match", element: <Navigate to="/dropcatch/free" replace /> },
          { path: "pending-delete", element: <Navigate to="/dropcatch/backorder" replace /> },
          { path: "server-hold", element: <Navigate to="/search/all-database" replace /> },
          {
            handle: { title: "Dashboard" },
            path: "dashboard",
            element: (
              <Suspense fallback={Fallback}>
                <DropcatchPage />
              </Suspense>
            ),
          },
          {
            path: "hot-domains",
            element: (
              <Suspense fallback={Fallback}>
                <DropcatchPage />
              </Suspense>
            ),
          },
          {
            path: "free",
            element: (
              <Suspense fallback={Fallback}>
                <DropcatchPage />
              </Suspense>
            ),
          },
          {
            path: "backorder",
            element: (
              <Suspense fallback={Fallback}>
                <DropcatchPage />
              </Suspense>
            ),
          },
          {
            path: "forsale",
            element: (
              <Suspense fallback={Fallback}>
                <DropcatchPage />
              </Suspense>
            ),
          },
          {
            path: "auctions",
            element: (
              <Suspense fallback={Fallback}>
                <DropcatchPage />
              </Suspense>
            ),
          },
        ],
      },

      {
        path: "/filters",
        element: <Navigate to="/settings/filters" replace />,
      },

      {
        handle: { title: "Settings" },
        path: "/settings",
        element: (
          <RequireRole roles={["super_admin", "team_admin"]}>
            <Suspense fallback={Fallback}>
              <SettingsPage />
            </Suspense>
          </RequireRole>
        ),
      },
      {
        handle: { title: "Filters" },
        path: "/settings/filters",
        element: (
          <RequireRole roles={["super_admin"]}>
            <Suspense fallback={Fallback}>
              <FiltersPipelinePage />
            </Suspense>
          </RequireRole>
        ),
      },
      {
        handle: { title: "Proxy" },
        path: "/settings/proxy",
        element: (
          <RequireRole roles={["super_admin", "team_admin"]}>
            <Suspense fallback={Fallback}>
              <ProxySettingsPage />
            </Suspense>
          </RequireRole>
        ),
      },
      {
        handle: { title: "Notifications" },
        path: "/settings/notifications",
        element: (
          <RequireRole roles={["super_admin"]}>
            <Suspense fallback={Fallback}>
              <NotificationsPage />
            </Suspense>
          </RequireRole>
        ),
      },
      {
        handle: { title: "API limits" },
        path: "/settings/limits",
        element: (
          <RequireRole roles={["super_admin", "team_admin"]}>
            <Suspense fallback={Fallback}>
              <LimitsPage />
            </Suspense>
          </RequireRole>
        ),
      },
      {
        handle: { title: "Users" },
        path: "/settings/users",
        element: (
          <RequireRole roles={["super_admin", "team_admin"]}>
            <Suspense fallback={Fallback}>
              <UsersPage />
            </Suspense>
          </RequireRole>
        ),
      },
      {
        handle: { title: "My profile" },
        path: "/settings/profile",
        element: (
          <Suspense fallback={Fallback}>
            <ProfilePage />
          </Suspense>
        ),
      },
      {
        handle: { title: "Check errors" },
        path: "/check-errors",
        element: (
          <Suspense fallback={Fallback}>
            <CheckErrorsPage />
          </Suspense>
        ),
      },
      {
        path: "/modules/auction",
        handle: { title: "Auction" },
        element: (
          <Suspense fallback={Fallback}>
            <AuctionModuleLayout />
          </Suspense>
        ),
        children: [
          { index: true, element: <Navigate to="sources" replace /> },
          {
            handle: { title: "Auction sources" },
            path: "sources",
            element: (
              <Suspense fallback={Fallback}>
                <AuctionSourcesListPage />
              </Suspense>
            ),
          },
          {
            path: "sources/:source",
            element: (
              <Suspense fallback={Fallback}>
                <AuctionSourceDetailPage />
              </Suspense>
            ),
          },
          {
            handle: { title: "Auction runs" },
            path: "runs",
            element: (
              <Suspense fallback={Fallback}>
                <AuctionRunsPage />
              </Suspense>
            ),
          },
          {
            handle: { title: "Auction matches" },
            path: "matches",
            element: (
              <Suspense fallback={Fallback}>
                <AuctionMatchesPage />
              </Suspense>
            ),
          },
        ],
      },
      {
        handle: { title: "Modules" },
        path: "/modules",
        element: (
          <RequireRole roles={["super_admin", "team_admin"]}>
            <Suspense fallback={Fallback}>
              <ModulesPage />
            </Suspense>
          </RequireRole>
        ),
      },
      {
        path: "/modules/proxy-settings",
        element: <Navigate to="/settings/proxy" replace />,
      },
      {
        handle: { title: "Automatic parser" },
        path: "/modules/parser-settings",
        element: (
          <RequireRole roles={["super_admin", "team_admin"]}>
            <Suspense fallback={Fallback}>
              <ParserSettingsPage />
            </Suspense>
          </RequireRole>
        ),
      },
    ],
  },
]);
