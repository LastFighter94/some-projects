export interface iMyOrganizationsInfo {
  id: number;
  title: string;
  inn: string;
  kpp: string;
  ogrn: string;
  address: string;
  fullName: string;
}

export const myOrganizationsInfo: iMyOrganizationsInfo[] = [
  {
    id: 0,
    title: 'ООО «СтройПром»',
    inn: 'ИНН 7701234567',
    kpp: 'КПП 112774600',
    ogrn: 'ОГРН 7701234567',
    address: 'г. Москва, ул. Ленина, д. 5, офис 12',
    fullName: 'Константинова Екатерина Валерьевна',
  },
  {
    id: 1,
    title: 'ИП «ТурЛидер»',
    inn: 'ИНН 7701234567',
    kpp: 'КПП 112774600',
    ogrn: 'ОГРН 7701234567',
    address: 'г. Москва, ул. Ленина, д. 5, офис 12',
    fullName: 'Константинова Екатерина Валерьевна',
  },
  {
    id: 2,
    title: 'ООО «СтройПром»',
    inn: 'ИНН 7701234567',
    kpp: 'КПП 112774600',
    ogrn: 'ОГРН 7701234567',
    address: 'г. Москва, ул. Ленина, д. 5, офис 12',
    fullName: 'Константинова Екатерина Валерьевна',
  },
];
