import { ref, onMounted, onBeforeUnmount } from 'vue';

export function useDropdown() {
  const isOpen = ref(false);
  const wrapperRef = ref<HTMLElement | null>(null);

  const open = () => {
    isOpen.value = true;
  };

  const close = () => {
    isOpen.value = false;
  };

  const toggle = () => {
    // eslint-disable-next-line no-unused-expressions
    isOpen.value ? close() : open();
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (wrapperRef.value && !wrapperRef.value.contains(event.target as Node)) {
      close();
    }
  };

  onMounted(() => {
    document.addEventListener('click', handleClickOutside);
  });
  onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside);
  });

  return {
    isOpen,
    wrapperRef,
    open,
    close,
    toggle,
  };
}
