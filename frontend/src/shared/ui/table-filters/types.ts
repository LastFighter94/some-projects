import * as React from "react";

export type FilterKey = string;

export type FilterOption = { label: string; value: string };

export type BaseField<K extends FilterKey> = {
  key: K;
  label: string;
  description?: string;
};

export type TextField<K extends FilterKey> = BaseField<K> & {
  type: "text";
  placeholder?: string;
};

export type SelectField<K extends FilterKey> = BaseField<K> & {
  type: "select";
  placeholder?: string;
  options: FilterOption[];
  clearable?: boolean;
};

export type MultiSelectField<K extends FilterKey> = BaseField<K> & {
  type: "multiSelect";
  placeholder?: string;
  options: FilterOption[];
};

export type BooleanField<K extends FilterKey> = BaseField<K> & {
  type: "boolean";
  trueLabel?: string;
  falseLabel?: string;
  clearable?: boolean;
};

export type NumberRangeField<K extends FilterKey> = BaseField<K> & {
  type: "numberRange";
  minKey: K;
  maxKey: K;
  minPlaceholder?: string;
  maxPlaceholder?: string;
};

export type FilterField<K extends FilterKey> =
  | TextField<K>
  | SelectField<K>
  | MultiSelectField<K>
  | BooleanField<K>
  | NumberRangeField<K>;

export type FiltersState = Record<string, unknown>;

export type FilterDropdownProps<S extends FiltersState> = {
  title?: string;
  fields: FilterField<keyof S & string>[];
  defaultValue?: Partial<S>;

  value: S;
  onChange: (next: S) => void;

  onReset?: () => void;
  resetLabel?: string;

  className?: string;
  contentClassName?: string;

  trigger: React.ReactElement;
};
