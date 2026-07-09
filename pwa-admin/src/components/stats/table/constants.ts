import { StatsGroupValue } from "@/api/stats/constants.ts";
import type { CheckboxSelectOption } from "@/components/ui/checkbox.tsx";

export const STATS_TABLE_COLS: string[] = [
  "Дата",
  "Клики",
  "Уник",
  "Установ",
  "Откр",
  "Push подп",
  "Рег",
  "Депоз",
  "CR% у/и",
  "CR% у/push",
  "CR% и/push",
];

export const STATS_TABLE_GROUPED_COLS: string[] = [
  "Название",
  "Клики",
  "Уник",
  "Установ",
  "Откр",
  "Push подп",
  "Рег",
  "Депоз",
  "CR% у/и",
  "CR% у/push",
  "CR% и/push",
];

export const STATS_TABLE_GROUP_OPTIONS: CheckboxSelectOption<StatsGroupValue>[] =
  [
    {
      value: StatsGroupValue.PWA,
      label: "PWA",
    },
    {
      value: StatsGroupValue.DOMAIN,
      label: "Домену",
    },
    {
      value: StatsGroupValue.TAG,
      label: "Тегу",
    },
  ];
