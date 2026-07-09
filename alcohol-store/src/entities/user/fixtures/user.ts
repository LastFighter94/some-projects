import { type UserResponseData } from '@/entities/user/model';

export const fakeUserIvan: UserResponseData = {
  id: '23232',
  phone: '99999999',
  firstName: null,
  lastName: null,
  middleName: null,
  email: null,
  birthDate: null,
  gender: null,
  newsAgreement: null,
  createdAt: '2024-08-28T12:34:51.528',
  updatedAt: '2024-08-28T12:34:51.528',
  cardLevel: '1',
};

export const fakeNoUser: UserResponseData = null;
