import { Plus, Pencil, Trash2 } from "lucide-react";
import { AppPage } from "@/components/layout/AppPage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const MOCK_ACCOUNTS = [
  { id: 1, name: "Аккаунт #1" },
  { id: 2, name: "Аккаунт #2" },
];

export function IntegrationsPage() {
  return (
    <AppPage>
      <div className="flex items-start justify-between gap-4 mb-6">
        <div
          role="heading"
          aria-level={1}
          className="text-2xl font-semibold tracking-tight text-foreground"
        >
          Интеграции
        </div>
      </div>

      <div className="flex flex-col gap-5 rounded-[14px] border border-[#E5E5E5] bg-white dark:bg-card p-6 max-w-[568px] w-full shadow-sm">
        <h2 className="text-base text-2xl max-lg:text-[20px] font-semibold text-foreground tracking-normal">
          Аккаунты Cloudflare
        </h2>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-muted-foreground">
              Название
            </label>
            <Input
              placeholder="HotCasino"
              className="h-9 w-full rounded-md border-[#E5E5E5] bg-white px-3 focus-visible:ring-1 focus-visible:ring-[#4D70FA]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-muted-foreground">
              Почта (для API)
            </label>
            <Input
              placeholder="your@example.com"
              type="email"
              className="h-9 w-full rounded-md border-[#E5E5E5] bg-white px-3 focus-visible:ring-1 focus-visible:ring-[#4D70FA]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-muted-foreground">
              API ключ
            </label>
            <Input
              placeholder="GlobalAPIKey"
              className="h-9 w-full rounded-md border-[#E5E5E5] bg-white px-3 focus-visible:ring-1 focus-visible:ring-[#4D70FA]"
            />
          </div>
        </div>

        <Button
          variant="default"
          className="w-full bg-[#4D70FA] hover:bg-[#4D70FA]/95 text-white font-medium text-sm gap-1 mt-1 h-9 rounded-md shadow-none border-0"
        >
          <Plus className="size-4" />
          Добавить
        </Button>
      </div>

      <div className="mt-3 flex flex-col gap-3 max-w-[568px] w-full">
        {MOCK_ACCOUNTS.map((acc) => (
          <div
            key={acc.id}
            className="flex items-center justify-between rounded-[14px] border border-[#E5E5E5] bg-white dark:bg-card px-5 py-4 shadow-sm"
          >
            <span className="font-medium text-foreground text-sm">
              {acc.name}
            </span>

            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon-xs"
                className="text-muted-foreground hover:text-foreground"
              >
                <Pencil className="size-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon-xs"
                className="text-destructive hover:text-destructive/80 hover:bg-destructive/10"
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </AppPage>
  );
}
