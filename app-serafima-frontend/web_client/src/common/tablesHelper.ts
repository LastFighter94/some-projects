import { type QTableProps } from 'quasar';

export type QColumns = NonNullable<QTableProps['columns']>;
export type QColumn = QColumns[number];

import { formatDateString } from 'src/common/formatDate';
import { toFixedNumber } from 'src/common/formatNumber';

export function getColumn(name: string, params: Partial<QColumn>): QColumn {
  return {
    name,
    required: true,
    label: name,
    align: 'left',
    field: name,
    sortable: false,
    style: 'max-width: 700px; white-space: pre-wrap;',
    ...params,
  };
}

export function getColumnDate(
  name: string,
  params: Partial<QColumn>,
  format?: string,
): QColumn {
  const newParams = {
    ...params,
    format: (value: string) => formatDateString(value, format),
  };

  return getColumn(name, newParams);
}
export function getColumnInt(name: string, params: Partial<QColumn>): QColumn {
  const newParams: Partial<QColumn> = {
    align: 'right',
    ...params,
    format: (value: string) => toFixedNumber(value, 0),
  };
  return getColumn(name, newParams);
}

export function getColumnFloat(
  name: string,
  params: Partial<QColumn>,
  digits = 2,
): QColumn {
  const newParams: Partial<QColumn> = {
    align: 'right',
    ...params,
    format: (value: string) => toFixedNumber(value, digits),
  };
  return getColumn(name, newParams);
}

export function getColumnAction(
  name: string,
  params: Partial<QColumn> = {},
): QColumn {
  const newParams = {
    ...params,
    field: '',
    label: '',
    style: 'width: 40px;',
  };
  return getColumn(name, newParams);
}
