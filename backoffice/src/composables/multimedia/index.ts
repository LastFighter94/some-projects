import { ref } from 'vue';
import { Conversions, MultimediaFormatted, MultimediaGroup, MultimediaUploadResult } from '@/composables/multimedia/model.ts';
import api from '@/api';
import { FileUploadDto, FileUploadDtoResizeEnumEnum, MultimediaFileImage } from '@/api/generated/multimedia';

export function useMultimedia() {
  const isUpload = ref(false);

  // метод загрузки медиа файла в определенную группу
  async function upload(file: File, groupId: MultimediaGroup): Promise<MultimediaUploadResult | null> {
    let result = null;

    try {
      isUpload.value = true;

      const { data } = await api.multimedia.media.upload(groupId, file);

      result = formMultimediaData(data);
    } catch (e) {
      // eslint-disable-next-line
      console.error(e);
    } finally {
      isUpload.value = false;
    }

    return result;
  }

  // метод загрузки медиа файла в определенную группу
  async function uploadСonversionImage(file: File, conversions: Conversions | null = null): Promise<MultimediaUploadResult | null> {
    let result = null;

    try {
      isUpload.value = true;

      const { data } = await api.multimedia.media.upload1(JSON.stringify(conversions), file);

      result = formMultimediaData(data);
    } catch (e) {
      // eslint-disable-next-line
      console.error(e);
    } finally {
      isUpload.value = false;
    }

    return result;
  }

  function uploadEditorImage(groupId: MultimediaGroup) {
    return async (file: File): Promise<string | null> => {
      let result = null;

      try {
        isUpload.value = true;
        const { data } = await api.multimedia.media.upload(groupId, file);
        const lRetina = (data || []).find((item) => item.resizeEnum === FileUploadDtoResizeEnumEnum.LRetina);
        const id = lRetina ? String(lRetina.id) : data[0].id as string;

        result = getSrc(id);
      } catch (e) {
        // eslint-disable-next-line
        console.error(e);
      } finally {
        isUpload.value = false;
      }

      return result;
    };
  }

  // возвращает путь до файла мультимедиа
  function getSrc(mediaId: string) {
    return `/admin/v1/multimedia/media/downloadFile/${mediaId}`;
  }

  function formMultimediaData(files: FileUploadDto[] | MultimediaFileImage[]): MultimediaUploadResult {
    return {
      name: files[0]?.name as string,
      original: files,
      formatted: Object.values(files).reduce((acc, item) => {
        const resize = (item as MultimediaFileImage).resize || (item as FileUploadDto).resizeEnum;

        acc[resize as string] = item.id as string;
        return acc;
      }, {} as MultimediaFormatted),
    };
  }

  return {
    isUpload,

    upload,
    getSrc,
    uploadEditorImage,
    formMultimediaData,
    uploadСonversionImage,
  };
}
