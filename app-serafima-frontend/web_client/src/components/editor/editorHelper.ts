import {
  getColumn,
  getColumnAction,
  getColumnInt,
  getColumnFloat,
  getColumnDate,
  QColumn,
} from 'src/common/tablesHelper';

export interface Schema {
  [key: string]: {
    editable?: boolean;
    type?:
      | 'string'
      | 'int'
      | 'float'
      | 'date'
      | 'select'
      | 'actions'
      | 'boolean';
    label?: string;
    style?: unknown;
    options?: Array<{ label: string; value: unknown }>;
    classes?: string;
    align?: QColumn['align'];
    // [key in keyof QColumn]?: QColumn[key];
  };
}

export function createColumns(schema: Schema) {
  return Object.keys(schema).map((key) => {
    const options = {
      ...schema[key],
      name: key,
      type: schema[key]?.type || 'string',
    };

    switch (options.type) {
      case 'actions':
        return getColumnAction(key);
      case 'int':
        return getColumnInt(key, options as Partial<QColumn>);
      case 'float':
        return getColumnFloat(key, options as Partial<QColumn>, 2);
      case 'date':
        return getColumnDate(key, options as Partial<QColumn>, 'DD.MM.YYYY');
      default:
        return getColumn(key, options as Partial<QColumn>);
    }
  });
}
