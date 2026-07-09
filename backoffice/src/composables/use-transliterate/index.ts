import { watch, ref, isRef } from 'vue';
import { transliterate } from '@/helpers';

type FormParam = Record<string, any>

export function useTransliterate(form: FormParam, fromKey: keyof FormParam, toKey: keyof FormParam | Array<keyof FormParam>) {
  const isStopped = ref(false);

  watch(form, () => {
    if (isStopped.value) {
      return;
    }

    startTransliterate();
  });

  function startTransliterate() {
    if (isStopped.value) {
      return;
    }

    const formData: FormParam = isRef(form) ? form.value as FormParam : form;

    const newValue = transliterate(String(formData[fromKey] || '')).toLowerCase();

    if (Array.isArray(toKey)) {
      toKey.forEach((key) => {
        formData[key] = newValue;
      });
    } else {
      formData[toKey] = newValue;
    }
  }

  function stopTransliterate() {
    isStopped.value = true;
  }

  return {
    stopTransliterate,
    startTransliterate,
  };
}
