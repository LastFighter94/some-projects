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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd?: (pixelId: string, token: string) => Promise<void>;
};

const BTN = "h-9 rounded-[10px] px-4 text-sm font-medium";

function AddPixelForm({
  onAdd,
}: {
  onAdd?: (pixelId: string, token: string) => Promise<void>;
}) {
  const [pixelId, setPixelId] = React.useState("");
  const [token, setToken] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!onAdd) return;
    setLoading(true);
    try {
      await onAdd(pixelId, token);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="contents">
      <ModalHeader>
        <ModalTitleRow>
          <ModalTitle>Добавление пикселя</ModalTitle>
        </ModalTitleRow>
      </ModalHeader>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label
            htmlFor="pixel-id"
            className="text-sm font-normal text-foreground"
          >
            ID пикселя
          </Label>
          <Input
            id="pixel-id"
            value={pixelId}
            onChange={(e) => setPixelId(e.target.value)}
            placeholder="ID пикселя"
            autoFocus
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label
            htmlFor="pixel-token"
            className="text-sm font-normal text-foreground"
          >
            Токен
          </Label>
          <Input
            id="pixel-token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Токен"
          />
        </div>
      </div>

      <ModalFooter>
        <ModalClose asChild>
          <Button type="button" variant="outline" className={BTN} disabled={loading}>
            Отмена
          </Button>
        </ModalClose>
        <Button type="submit" className={BTN} disabled={loading}>
          {loading ? "Добавление..." : "Добавить"}
        </Button>
      </ModalFooter>
    </form>
  );
}

export function AnalyticsAddPixelModal({ open, onOpenChange, onAdd }: Props) {
  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent className="bg-background">
        {open && <AddPixelForm key={String(open)} onAdd={onAdd} />}
      </ModalContent>
    </Modal>
  );
}
