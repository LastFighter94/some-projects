type UserTypeCommon = {
  clientID: number;
  subscriptionID: number | null;
  registrationDate: string;
  status: string;
  phone: number;
  email: string;
  firstName: string;
  lastName: string;
  patronymic: string;
  city: number;
  gender: number;
  birthdate: string; // dateTime
  citizenship: number;
  communication: number;
  company?: number;
};

export type UserInfo = UserTypeCommon & {
  advertising: boolean;
  forbidden: string;
  delete_personal_data: boolean;
  delete_personal_data_date: string; // dateTime
  bonus: number;

  // Если появится нужда — сюда можно добавить тип чат-структуры
  // chat?: {
  //   url: string;
  //   inbox: string;
  //   id: string | number;
  // };
};

export type NewUserInfoPayload = {
  clientID: string | number;
  phone: string;
  email: string;
  firstName: string;
  lastName: string;
  patronymic?: string;
  city: number;
  company?: number;
  branch?: string | number;
  gender?: number | null;
  birthdate?: string; // dateTime
  citizenship?: number;
  communication: number | null;
  device?: any;
  roistat?: any;
};

export type NewUserInfoResponse = UserTypeCommon & {
  branch: number;
};

export type DeleteUserInfoPayload = {
  agreement: string; // string = ключ токен + телефон пользователя
};

export type DeleteUserInfoResponse = UserTypeCommon & {
  forbidden: string;
  delete_personal_data: boolean;
  delete_personal_data_date: string; // dateTime
  bonus: number;
};
