export interface Tag {
  id: number;
  team_id: number;
  name: string;
}

export interface TagsResponse {
  tags: Tag[];
}
