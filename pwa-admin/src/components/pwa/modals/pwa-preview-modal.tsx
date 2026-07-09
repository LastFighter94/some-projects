import * as React from "react";
import {
  Modal,
  ModalContent,
  ModalTitleRow,
  ModalHeader,
  ModalTitle,
  ModalFooter,
  ModalClose,
} from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { PhonePreview } from "@/components/pwa/create/phone-preview";
import type { PwaAggregate } from "@/api/pwas";
import { usePwaCreateStoreCtx } from "@/store/use-pwa-create-store";
import { PwaCreateStoreProvider } from "@/store/pwa-create-store-provider";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  aggregate: PwaAggregate;
};

const BTN = "h-9 rounded-[10px] px-4 text-sm font-medium";

function PwaPreviewModalContent({ open, onOpenChange, aggregate }: Props) {
  const storeApi = usePwaCreateStoreCtx();

  React.useEffect(() => {
    if (!open) return;
    const store = storeApi.getState();
    const previous = store.snapshot();
    store.loadFromAggregate(aggregate);
    return () => store.restore(previous);
  }, [open, aggregate, storeApi]);

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent className="max-w-sm bg-background">
        <ModalHeader>
          <ModalTitleRow>
            <ModalTitle>Предпросмотр</ModalTitle>
          </ModalTitleRow>
        </ModalHeader>

        <div className="flex justify-center py-4">
          <PhonePreview
            defaultPlatform={
              aggregate.pwa.template === "google_play" ? "android" : "ios"
            }
          />
        </div>

        <ModalFooter>
          <ModalClose asChild>
            <Button variant="outline" className={BTN}>
              Закрыть
            </Button>
          </ModalClose>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}

export function PwaPreviewModal(props: Props) {
  return (
    <PwaCreateStoreProvider>
      <PwaPreviewModalContent {...props} />
    </PwaCreateStoreProvider>
  );
}
