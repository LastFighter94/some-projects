export interface MenuNode {
  id: number; // id серафимы или суперсета
  uid: string; // id cпрефиксом типа (для навигации)
  parentUid: string; // uid родителя
  objectId: number; // оригинальный object_id
  type: 'id' | 'invest' | 'cluster';
  level: number;
  label: string;
  children: Array<MenuNode>;
}
