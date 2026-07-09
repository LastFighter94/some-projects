import { helpers } from '@vuelidate/validators';

export default function colorValidation(color: string) {
  return !helpers.req(color) || (/^([0-9A-F]{3}){1,2}$/i.test(String(color)));
}
