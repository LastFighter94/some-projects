import { useRuntimeConfig } from 'nuxt/app';
import { FileDto } from '@/entities/product';
import { ImageFormatFromServer } from '@/app/api';

export function getPoster(file: FileDto | null): string {
  const {
    public: { apiMediaUrl },
  } = useRuntimeConfig();

  return file &&
    file.links &&
    ImageFormatFromServer.ORIGINAL in file.links &&
    file.links[ImageFormatFromServer.ORIGINAL]
    ? `${apiMediaUrl}/${file.links[ImageFormatFromServer.ORIGINAL]}`
    : '';
}
