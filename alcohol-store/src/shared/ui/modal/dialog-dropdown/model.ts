type DefaultOptionValue = string | number | boolean;

interface Option<T> {
  label: string;
  value: T;
}

export type ModalDialogDropdownGeneric =
  | DefaultOptionValue
  | Option<DefaultOptionValue>;
