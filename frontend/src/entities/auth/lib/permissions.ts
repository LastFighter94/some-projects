import type { AuthUser, Role } from "../model/types";

const ROLE_RANK: Record<Role, number> = {
  super_admin: 4,
  team_admin: 3,
  user: 2,
  guest: 1,
};

export function hasMinRole(user: AuthUser | null | undefined, min: Role): boolean {
  if (!user) return false;
  return ROLE_RANK[user.role] >= ROLE_RANK[min];
}

export function isSuperAdmin(user: AuthUser | null | undefined): boolean {
  return user?.role === "super_admin";
}

export function isTeamAdmin(user: AuthUser | null | undefined): boolean {
  return user?.role === "team_admin";
}

export function isGuest(user: AuthUser | null | undefined): boolean {
  return user?.role === "guest";
}

export function canSeeAllDomainsTab(user: AuthUser | null | undefined): boolean {
  return isSuperAdmin(user);
}

export function canManageFilters(user: AuthUser | null | undefined): boolean {
  return isSuperAdmin(user);
}

export function canManageMonitoringRecipients(user: AuthUser | null | undefined): boolean {
  return isSuperAdmin(user);
}

export function canManageProxies(user: AuthUser | null | undefined): boolean {
  return hasMinRole(user, "team_admin");
}

export function canManageParsers(user: AuthUser | null | undefined): boolean {
  return hasMinRole(user, "team_admin");
}

export function canManageApiKeys(user: AuthUser | null | undefined): boolean {
  return hasMinRole(user, "team_admin");
}

export function canManageGlobalApiKeys(user: AuthUser | null | undefined): boolean {
  return isSuperAdmin(user);
}

export function canManageTeams(user: AuthUser | null | undefined): boolean {
  return isSuperAdmin(user);
}

export function canManageUsers(user: AuthUser | null | undefined): boolean {
  return hasMinRole(user, "team_admin");
}

export function canEditDomains(user: AuthUser | null | undefined): boolean {
  return Boolean(user) && !isGuest(user);
}

/** POST /domains/ahrefs/fetch — backend: user role and higher (not guest). */
export function canFetchAhrefs(user: AuthUser | null | undefined): boolean {
  return hasMinRole(user, "user");
}

export function canEditOwnPassword(user: AuthUser | null | undefined): boolean {
  return Boolean(user) && !isGuest(user);
}

export function canEditOwnTelegram(user: AuthUser | null | undefined): boolean {
  return Boolean(user) && !isGuest(user);
}

export function canSeeModulesTab(user: AuthUser | null | undefined): boolean {
  return hasMinRole(user, "team_admin");
}

/** PATCH auction sources / manual ingestion run — backend: super_admin only */
export function canManageAuctionIntegration(user: AuthUser | null | undefined): boolean {
  return isSuperAdmin(user);
}

/** PUT /admin/filter-limits/{filter} — backend: super_admin only (creates a change request) */
export function canManageFilterLimits(user: AuthUser | null | undefined): boolean {
  return isSuperAdmin(user);
}

/** approve/reject change requests — backend: team_admin+, NOT the author */
export function canApproveChangeRequests(user: AuthUser | null | undefined): boolean {
  return hasMinRole(user, "team_admin");
}
