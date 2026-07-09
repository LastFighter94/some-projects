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

const BTN = "h-9 rounded-[10px] px-4 text-sm font-medium";

export function PwaDuplicateConfirmModal({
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
            <ModalTitle>Дублировать PWA</ModalTitle>
          </ModalTitleRow>
          <ModalDescription>
            Вы уверены что хотите скопировать PWA {pwaName}?
          </ModalDescription>
        </ModalHeader>
        <ModalFooter>
          <ModalClose asChild>
            <Button
              variant="outline"
              className={`${BTN} bg-surface`}
              disabled={loading}
            >
              Отмена
            </Button>
          </ModalClose>
          <Button className={BTN} onClick={onConfirm} disabled={loading}>
            Копировать
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
