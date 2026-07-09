import { FormSelectOption } from '@/shared/ui/form/select';

export interface FeedbackForm {
  title?: string;
  required: boolean;
  options?: FormSelectOption[];
  placeholder?: string;
  label?: string;
  additionalLabel?: string;
}
