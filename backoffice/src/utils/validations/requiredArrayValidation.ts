import { helpers } from '@vuelidate/validators';

export default function requiredArrayValidation(array: Array<any>) {
  const newArray = array.reduce((acc, item) => {
    if (typeof item === 'string' && !item) {
      return acc;
    }

    if (typeof item === 'object' && item !== null && Object.keys(item).length === 0) {
      return acc;
    }

    if (Array.isArray(item) && !item.length) {
      return acc;
    }

    acc.push(item);

    return acc;
  }, [] as Array<any>);

  return !helpers.req(array) || newArray.length !== 0;
}
