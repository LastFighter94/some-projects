import { Plus, UserRound } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Text } from "@/shared/ui/typography/text";
import { Button } from "@/shared/ui/kit/button/button";
import { isSuperAdmin, useCurrentUser } from "@/entities/auth";

type Props = {
  onAddUser: () => void;
  onAddTeam: () => void;
};

export function UsersPageHeader({ onAddUser, onAddTeam }: Props) {
  const navigate = useNavigate();
  const user = useCurrentUser();
  const showAddTeam = isSuperAdmin(user);

  return (
    <div className="flex justify-between items-center gap-3">
      <Text size="xl" weight="semibold">
        Users
      </Text>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          className="gap-2"
          onClick={() => navigate("/settings/profile")}
        >
          <UserRound className="h-4 w-4" />
          <span>My profile</span>
        </Button>

        <Button type="button" className="gap-2" onClick={onAddUser}>
          <Plus className="h-4 w-4" />
          <span>Add user</span>
        </Button>

        {showAddTeam ? (
          <Button type="button" variant="outline" className="gap-2" onClick={onAddTeam}>
            <Plus className="h-4 w-4" />
            <span>Add team</span>
          </Button>
        ) : null}
      </div>
    </div>
  );
}
