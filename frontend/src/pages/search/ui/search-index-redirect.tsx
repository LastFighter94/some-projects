import { Navigate } from "react-router-dom";

import { canSeeAllDomainsTab, useCurrentUser } from "@/entities/auth";

/** `/search` without a segment: admins go to tables, everyone else to DropCatch (domain cards use `/search/:id`). */
export function SearchIndexRedirect() {
  const user = useCurrentUser();
  return canSeeAllDomainsTab(user) ? (
    <Navigate to="all-database" replace />
  ) : (
    <Navigate to="/dropcatch" replace />
  );
}
