interface User {
  id: number;
  full_name: string;
}

export interface Directions {
  id: number;
  title: string;
  is_archived: boolean;
  created_by: User;
  updated_by: User;
}

export interface DirectionsBody {
  title: string;
  is_archived: boolean;
}
