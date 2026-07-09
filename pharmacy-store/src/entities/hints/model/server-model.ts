export interface SearchHintsFromServer {
  items: IHint[];
  total: number;
}

export interface IHint {
  id: string;
  createdAt: string;
  modifiedAt: string;
  hint: string;
  url: string;
  startDate: string;
  endDate: string;
  isActive: true;
  sortIndex: number;
  locales: [
    {
      countryId: string;
      baseStoreId: string;
    },
  ];
}
