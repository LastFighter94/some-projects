import { computed, reactive, ref } from 'vue';
import { FileFromServer, ProductImageSizes } from '@/entities/product';
import { MediaImageCarouselSlideClickEvent } from '@/features/media/image-carousel';

interface ModalData {
  id: ModalId;
  show: boolean;
  index: number;
  images: FileFromServer[];
  size: ProductImageSizes;
}
enum ModalId {
  IMAGES = 'images',
  CERTIFICATES = 'certificates',
}
type PageModal = { [key in ModalId]: ModalData };
type UseModal = { [key in ModalId]: FileFromServer[] };

export default function useModal(files: UseModal) {
  const pageModal: PageModal = {
    [ModalId.IMAGES]: initModal(ModalId.IMAGES, files, ProductImageSizes.M),
    [ModalId.CERTIFICATES]: initModal(
      ModalId.CERTIFICATES,
      files,
      ProductImageSizes.M,
    ),
  };
  const currentId = ref<ModalId>(ModalId.IMAGES);

  return {
    ids: ModalId,
    data: computed(() => pageModal[currentId.value]),
    action: {
      open(pageModalId: ModalId, slideData: MediaImageCarouselSlideClickEvent) {
        const currentModal = pageModal[pageModalId];

        currentId.value = pageModalId;
        currentModal.show = true;
        currentModal.index =
          typeof slideData === 'number' ? slideData : slideData.index;
      },
      close() {
        const currentModal = pageModal[currentId.value];

        currentModal.show = false;
      },
    },
  };
}

function initModal(
  id: ModalId,
  files: UseModal,
  size: ProductImageSizes,
): ModalData {
  return reactive({
    id,
    show: false,
    index: 0,
    images: files[id],
    size,
  });
}
