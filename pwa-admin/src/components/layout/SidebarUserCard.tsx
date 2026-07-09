import { SlidersHorizontal, User } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Modal, ModalTrigger } from "@/components/ui/modal";
import { useCurrentUser } from "@/hooks/use-current-user";
import { ProfileModalContent } from "./ProfileModal";

export function SidebarUserCard() {
  const { user, loading } = useCurrentUser();

  return (
    <Modal>
      <ModalTrigger asChild>
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-[8px] px-2 py-2 text-left transition-colors hover:bg-gray-100 dark:hover:bg-white/5"
        >
          <Avatar size="lg" className="rounded-xl after:hidden">
            <AvatarFallback className="rounded-xl bg-blue-600 text-white">
              <User aria-hidden="true" className="h-5 w-5" />
            </AvatarFallback>
          </Avatar>
          <span className="flex flex-1 flex-col overflow-hidden">
            <span className="truncate text-sm font-semibold text-sidebar-foreground">
              {loading ? "…" : (user?.name ?? "—")}
            </span>
            <span className="truncate text-xs text-muted-foreground">
              {loading ? "…" : (user?.email ?? "—")}
            </span>
          </span>
          <SlidersHorizontal
            aria-hidden="true"
            className="size-[18px] shrink-0 -rotate-90 text-muted-foreground"
          />
        </button>
      </ModalTrigger>

      <ProfileModalContent />
    </Modal>
  );
}
