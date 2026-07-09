import debounce from 'lodash.debounce';
import { ref, Ref, watch } from 'vue';

export function useDebounced<T>(watchedValue: Ref<T>, ms = 300): Ref<T> {
  const debounceValue = ref(watchedValue.value) as Ref<T>;

  const debounceFx = debounce((newValue: T) => {
    debounceValue.value = newValue;
  }, ms);

  watch(watchedValue, debounceFx);

  return debounceValue;
}
