import { UserRound } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Text } from "@/shared/ui/typography/text";
import { Button } from "@/shared/ui/kit/button/button";
import { isGuest, useCurrentUser } from "@/entities/auth";

export const SettingsHeader = () => {
  const navigate = useNavigate();
  const user = useCurrentUser();

  return (
    <div className="flex justify-between items-center">
      <Text size="xl" weight="semibold">
        Settings
      </Text>

      {!isGuest(user) ? (
        <Button
          type="button"
          variant="outline"
          className="gap-2"
          onClick={() => navigate("/settings/profile")}
        >
          <UserRound className="h-4 w-4" />
          <span>My profile</span>
        </Button>
      ) : null}
    </div>
  );
};
