import { SlidersHorizontal } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/shared/ui/kit/button";
import { Card, CardContent } from "@/shared/ui/kit/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/kit/table";
import {
  canManageFilters,
  canManageMonitoringRecipients,
  canManageProxies,
  canManageUsers,
  hasMinRole,
  useCurrentUser,
  type AuthUser,
} from "@/entities/auth";

type SettingsItem = {
  id: string;
  title: string;
  settingsPath: string;
  isVisible: (user: AuthUser | null) => boolean;
};

const SETTINGS: SettingsItem[] = [
  {
    id: "users",
    title: "Users",
    settingsPath: "/settings/users",
    isVisible: canManageUsers,
  },
  {
    id: "filters",
    title: "Filters",
    settingsPath: "/settings/filters",
    isVisible: canManageFilters,
  },
  {
    id: "proxy",
    title: "Proxy",
    settingsPath: "/settings/proxy",
    isVisible: canManageProxies,
  },
  {
    id: "notifications",
    title: "Notifications",
    settingsPath: "/settings/notifications",
    isVisible: canManageMonitoringRecipients,
  },
  {
    id: "limits",
    title: "API limits",
    settingsPath: "/settings/limits",
    isVisible: (user) => hasMinRole(user, "team_admin"),
  },
];

export function SettingsList() {
  const navigate = useNavigate();
  const user = useCurrentUser();

  const items = SETTINGS.filter((item) => item.isVisible(user));

  return (
    <Card className="min-h-0 flex-1 py-0 gap-0">
      <CardContent className="h-full min-h-0 p-0">
        <div className="h-full min-h-0 overflow-auto rounded-xl">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="px-4">Section</TableHead>
                <TableHead className="w-14 px-2 text-right" />
              </TableRow>
            </TableHeader>

            <TableBody className="border-t">
              {items.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={2} className="px-4 py-6 text-sm text-muted-foreground">
                    No sections available
                  </TableCell>
                </TableRow>
              ) : (
                items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="px-4 py-3 text-sm">{item.title}</TableCell>
                    <TableCell className="w-14 px-2 py-2 text-right">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-9 w-9 text-muted-foreground hover:text-foreground"
                        aria-label="Open section"
                        onClick={() => navigate(item.settingsPath)}
                      >
                        <SlidersHorizontal className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
