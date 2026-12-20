import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useState, type ReactNode } from "react";

type Props = { title: string; children: ReactNode; onClose: () => void; wide?: boolean };

export function Modal({ title, children, onClose, wide }: Props) {
  const [trigger] = useState(() => document.activeElement);
  return (
    <Dialog.Root open onOpenChange={open => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay"/>
        <Dialog.Content className={wide ? "modal wide" : "modal"} aria-describedby={undefined}
          onCloseAutoFocus={event => {
            event.preventDefault();
            if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
          }}>
          <div className="modal-heading">
            <Dialog.Title>{title}</Dialog.Title>
            <Dialog.Close aria-label="Close" className="icon"><X size={22}/></Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
