export type precisionType = '' | 0 | 1 | 2 | 3;

type User = {
  id: number;
  full_name: string;
};

export type ppProduct = {
  id: number;
  name: string;
  description: string;
};

export type ppProductObject = {
  product: ppProduct;
  object_id: number[];
  id: number;
  investment_project: {
    id: number;
    name: string;
    description: string | null;
    projects_count: number;
    cluster: {
      id: number;
      name: string;
    };
  };
  created_at: string;
  updated_at: string;
  object_name: string;
  formula: string;
  precision: precisionType;
  created_by: User;
  updated_by: User;
};

export type ppProductObjectRequestBody = {
  product: string;
  object_id: number[];
  investment_project_id: number | null;
  precision: precisionType;
  formula: string;
};

export type ppProductObjectItem = {
  id: number;
  name: string;
  parent_children_link: null | string;
};

export type ppProductParamItem = {
  id: number;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
  created_by: {
    id: number;
    full_name: string;
  };
  updated_by: null;
};
