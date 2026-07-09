import { Repeat2, Send } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePushCreateStore } from "@/store/use-push-create-store";
import type { PushType } from "@/lib/push-data";
import { PushFormParams } from "./sections/push-form-params";
import { PushFormSchedule } from "./sections/push-form-schedule";
import { PushFormContent } from "./sections/push-form-content";

const TYPE_OPTIONS: {
  value: PushType;
  icon: typeof Send;
  label: string;
  description: string;
}[] = [
  {
    value: "one-time",
    icon: Send,
    label: "Разовая",
    description: "Отправить один раз",
  },
  {
    value: "interval",
    icon: Repeat2,
    label: "Интервальная",
    description: "По расписанию",
  },
];

/** Локальный стейт + поля стора формы (name, tags); не пересекается с сегментацией. */
export function PushCreateForm() {
  const { type, setType } = usePushCreateStore();

  return (
    <Tabs value={type} onValueChange={(v) => setType(v as PushType)}>
      <TabsList variant="type-selector" className="w-full">
        {TYPE_OPTIONS.map(({ value, icon: Icon, label, description }) => (
          <TabsTrigger key={value} value={value}>
            <div className="flex items-end gap-2">
              <div className="flex size-9 items-center justify-center rounded-[8px] border group-data-[state=active]/tabs-trigger:border-white/20 group-data-[state=active]/tabs-trigger:bg-white/30 group-data-[state=inactive]/tabs-trigger:border-border group-data-[state=inactive]/tabs-trigger:bg-card">
                <Icon className="size-4" />
              </div>
              <div className="flex flex-col items-start">
                <span className="text-base font-medium leading-5">{label}</span>
                <span className="text-sm font-normal leading-[17px] group-data-[state=active]/tabs-trigger:text-primary-foreground/70 group-data-[state=inactive]/tabs-trigger:text-muted-foreground">
                  {description}
                </span>
              </div>
            </div>
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="one-time">
        <div className="flex flex-col gap-4">
          <PushFormParams />
          <PushFormSchedule />
          <PushFormContent />
        </div>
      </TabsContent>

      <TabsContent value="interval">
        <div className="flex flex-col gap-4">
          <PushFormParams />
          <PushFormSchedule />
          <PushFormContent />
        </div>
      </TabsContent>
    </Tabs>
  );
}
