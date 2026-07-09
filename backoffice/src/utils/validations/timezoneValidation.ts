import { helpers } from '@vuelidate/validators';

export default function timezoneValidation(timezone: string) {
  const pattern = /^[+-]?(0[0]|1[0-4]|[0-9]|0[1-9]|1[0-2]):(00|15|30|45)$/;
  return !helpers.req(timezone) || pattern.test(timezone);
}
