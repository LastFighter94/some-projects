// BACKEND GAP — вся секция "По поведению" не имеет полей в CreateCampaignInput.
// Нужно добавить: impressions_filter, clicks_filter, closes_filter, reg_filter, deposit_filter
// Значения хранятся в сторе для UX; на API пока не отправляются.

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { usePushCreateStore } from "@/store/use-push-create-store";

const BEHAVIOR_OPTIONS = ["Получали", "Не получали", "Не используется"];
const CLICK_OPTIONS = ["Кликали", "Не кликали", "Не используется"];
const CLOSE_OPTIONS = ["Закрывали", "Не закрывали", "Не используется"];
const REG_OPTIONS = [
  "Зарегистрировались",
  "Не зарегистрировались",
  "Не используется",
];
const DEPOSIT_OPTIONS = ["Сделали", "Не сделали", "Не используется"];

const triggerCls =
  "h-9 w-full rounded-[8px] border border-[#E5E5E5] bg-white px-3 shadow-xs text-base data-placeholder:text-[#737373] dark:bg-background dark:border-border";

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
};

function Field({ label, value, onChange, options }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium text-[#0A0A0A] dark:text-foreground">
        {label}
      </span>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className={triggerCls}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper">
          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function PushSegmentationBehavior() {
  const {
    behaviorImpressions,
    setBehaviorImpressions,
    behaviorClicks,
    setBehaviorClicks,
    behaviorCloses,
    setBehaviorCloses,
    behaviorRegistration,
    setBehaviorRegistration,
    behaviorDeposit,
    setBehaviorDeposit,
  } = usePushCreateStore();

  return (
    <div className="w-full rounded-[12px] border border-[#E5E5E5] light:bg-white p-4 pb-6 shadow-sm dark:border-border">
      <div className="flex flex-col gap-5">
        <h3 className="text-xl font-semibold text-[#0A0A0A] dark:text-foreground">
          По поведению
        </h3>

        <Field
          label="Показы"
          value={behaviorImpressions}
          onChange={setBehaviorImpressions}
          options={BEHAVIOR_OPTIONS}
        />
        <Field
          label="Клики"
          value={behaviorClicks}
          onChange={setBehaviorClicks}
          options={CLICK_OPTIONS}
        />
        <Field
          label="Закрытия"
          value={behaviorCloses}
          onChange={setBehaviorCloses}
          options={CLOSE_OPTIONS}
        />
        <Field
          label="Регистрация"
          value={behaviorRegistration}
          onChange={setBehaviorRegistration}
          options={REG_OPTIONS}
        />
        <Field
          label="Депозит"
          value={behaviorDeposit}
          onChange={setBehaviorDeposit}
          options={DEPOSIT_OPTIONS}
        />
      </div>
    </div>
  );
}
