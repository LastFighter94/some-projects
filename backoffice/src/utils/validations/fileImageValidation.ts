import { helpers } from '@vuelidate/validators';
import { FileDto } from '@/api/generated/product';

export default function fileImageValidation(file: FileDto | null) {
  return !helpers.req(file) || Boolean((file && file.name && Object.keys(file?.links || {}).length));
}
