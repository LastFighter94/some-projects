import { helpers } from '@vuelidate/validators';

export default function phoneValidation(phone: string) {
  const clearPhone = phone.replace(/[^\d]/g, '');
  return !helpers.req(phone) || clearPhone.length === 11;
}
