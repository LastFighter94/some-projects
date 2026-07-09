import { ref } from 'vue';
import { defineStore } from 'pinia';
import { MediaDto } from '@/api/generated/product';
import { isFile } from '@/helpers';
import { mapByKeys } from '@/helpers/object.ts';
import { initVuelidate } from '@/utils/validations';

function initState(data: Partial<MediaDto> = {}): MediaDto {
  const source: MediaDto = {
    mainImage: {},
    additionalContent: [],
    videoLinks: [],
    instructions: [],
    certificates: [],
  };

  return mapByKeys(source, data);
}

export const useMultimediaStore = defineStore('multimedia-store', () => {
  const rules = ref({
    mainImage: ['fileImage'],
  });

  const form = ref<MediaDto>(initState());

  // @ts-ignore
  const { isValidForm, errorMessages, validationTouch, touchForm, currentPercent, resetValidation } = initVuelidate(rules.value, form);

  function setData(data: Partial<MediaDto>) {
    form.value = initState(data);
  }

  function $reset() {
    form.value = initState();
    resetValidation();
  }

  // формируем объект данных который отправим на сервер
  function serverData() {
    const data: MediaDto = {};

    // mainImage
    if (form.value.mainImage && !isFile(form.value.mainImage) && form.value.mainImage.links) {
      data.mainImage = { ...form.value.mainImage };
    }

    // additionalContent
    if (form.value.additionalContent?.length) {
      const additionalContent = form.value.additionalContent.filter((item) => !isFile(item));

      if (additionalContent.length) {
        data.additionalContent = [...additionalContent];
      }
    }

    // videoLinks
    if (form.value.videoLinks?.length) {
      const videoLinks = form.value.videoLinks.filter((item) => Boolean(item.link && item.source));

      if (videoLinks.length) {
        data.videoLinks = [...videoLinks];
      }
    }

    // instructions
    if (form.value.instructions?.length) {
      const instructions = form.value.instructions.filter((item) => !isFile(item));

      if (instructions.length) {
        data.instructions = [...instructions];
      }
    }

    // certificates
    if (form.value.certificates?.length) {
      const certificates = form.value.certificates.filter((item) => !isFile(item));

      if (certificates.length) {
        data.certificates = [...certificates];
      }
    }

    return Object.keys(data).length ? data : null;
  }

  return {
    form,
    rules,

    isValidForm,
    errorMessages,
    currentPercent,

    touchForm,
    validationTouch,
    setData,
    $reset,
    serverData,
  };
});
