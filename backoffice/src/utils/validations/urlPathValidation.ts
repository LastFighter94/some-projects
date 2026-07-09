import { helpers } from '@vuelidate/validators';

export default function urlPathValidation(url: string) {
  const pattern = /^[A-z0-9_|-|-|+]*$/;
  return !helpers.req(url) || pattern.test(url);
}
