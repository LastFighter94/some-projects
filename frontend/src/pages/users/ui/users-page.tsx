import { useState } from "react";
import { isSuperAdmin, useCurrentUser } from "@/entities/auth";
import { UsersPageHeader } from "@/widgets/users-page-header/ui/users-page-header";
import { UsersList } from "@/widgets/users-list/ui/users-list";
import { TeamsList } from "@/widgets/teams-list/ui/teams-list";

export default function UsersPage() {
  const user = useCurrentUser();
  const [createUserOpen, setCreateUserOpen] = useState(false);
  const [createTeamOpen, setCreateTeamOpen] = useState(false);

  const isSuper = isSuperAdmin(user);

  return (
    <div className="grid h-full min-h-0 grid-rows-[auto_1fr] gap-y-[10px]">
      <UsersPageHeader
        onAddUser={() => setCreateUserOpen(true)}
        onAddTeam={() => setCreateTeamOpen(true)}
      />

      {isSuper ? (
        <div className="grid grid-cols-2 gap-3 min-h-0">
          <UsersList
            currentUser={user}
            createOpen={createUserOpen}
            onCreateOpenChange={setCreateUserOpen}
          />
          <TeamsList createOpen={createTeamOpen} onCreateOpenChange={setCreateTeamOpen} />
        </div>
      ) : (
        <div className="grid grid-cols-1 min-h-0">
          <UsersList
            currentUser={user}
            createOpen={createUserOpen}
            onCreateOpenChange={setCreateUserOpen}
          />
        </div>
      )}
    </div>
  );
}
