import type { FormSelectOption } from '@/components/form/select/model.ts';
import { translate } from '@/utils/i18n.ts';

export const activityOptions: Array<FormSelectOption> = [
  { label: translate('ui.table.active'), value: true },
  { label: translate('ui.table.unActive'), value: false },
];

export const productDefaultGroup = 'product-default-group';
