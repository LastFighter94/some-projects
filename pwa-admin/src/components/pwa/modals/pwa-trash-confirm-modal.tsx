import {
  Modal,
  ModalContent,
  ModalTitleRow,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalFooter,
  ModalClose,
} from "@/components/ui/modal";
import { Button } from "@/components/ui/button";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pwaName: string;
  onConfirm: () => void;
  loading?: boolean;
};

const BTN = "h-9 rounded-[10px] px-4 text-sm font-medium bg-surface";

export function PwaTrashConfirmModal({
  open,
  onOpenChange,
  pwaName,
  onConfirm,
  loading,
}: Props) {
  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent className="bg-background">
        <ModalHeader>
          <ModalTitleRow>
            <ModalTitle>Переместить в корзину</ModalTitle>
          </ModalTitleRow>
          <ModalDescription>
            Вы уверены, что хотите перенести в корзину PWA {pwaName}? На
            восстановление у вас будет 2 дня
          </ModalDescription>
        </ModalHeader>
        <ModalFooter>
          <ModalClose asChild>
            <Button variant="outline" className={BTN} disabled={loading}>
              Отмена
            </Button>
          </ModalClose>
          <Button
            variant="outline"
            className={BTN}
            onClick={onConfirm}
            disabled={loading}
          >
            В корзину
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
