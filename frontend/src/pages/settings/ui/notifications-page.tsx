import { BotSettings } from "@/widgets/bot-settings/ui/bot-settings";
import { RecipientsSettings } from "@/widgets/recipients-settings/ui/recipients-settings";

export default function NotificationsPage() {
  return (
    <div className="h-full overflow-auto">
      <div className="flex flex-col gap-4">
        <BotSettings />
        <RecipientsSettings />
      </div>
    </div>
  );
}
