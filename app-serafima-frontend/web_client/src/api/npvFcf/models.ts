export interface NpvFcfItem {
  id: number;
  investment_project: {
    id: number;
    name: string;
    description: string;
    cluster: {
      id: number;
      name: string;
    };
  };
  date: string;
  value: number;
  created_at: string;
  monitoring: {
    id: number;
    full_name: string;
  };
  type: {
    id: number;
    data_type_name: 'string';
    description: string;
  };
  category: {
    id: number;
    category_name: string;
  };
  info: {
    created_at: string;
    updated_by_id: number;
  };
}
