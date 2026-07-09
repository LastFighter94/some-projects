export interface CallFormData {
  title: string;
  text: string;
  successTitle: string;
  successText: string;
  fields?: CallFormField[];
  textarea?: {
    label: string;
    placeholder: string;
  };
  resetButton?: string;
  tabs?: { id: string | number; label: string }[];
}

export interface CallFormField {
  label: string;
  name: string;
  placeholder: string;
  value?: string;
}
