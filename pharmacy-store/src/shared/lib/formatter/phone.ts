import { Mask } from 'maska';

export function formatPhoneNumber(phoneNumber: string): string {
  const mask = new Mask({
    mask: '+7 (###) ###-##-##',
  });

  return mask.masked(phoneNumber);
}
