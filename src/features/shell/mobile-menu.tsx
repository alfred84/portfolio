'use client';

import { Menu, X } from 'lucide-react';
import { useId, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { Icon } from '@/shared/ui/icon';

interface MobileMenuProps {
  readonly label: string;
  readonly closeLabel: string;
  readonly children: ReactNode;
}

const BUTTON = 'inline-flex size-11 items-center justify-center rounded-sm hover:text-accent';

/**
 * A native modal dialog. The browser keeps focus inside, closes it with Escape and
 * returns focus to the button.
 */
export function MobileMenu({ label, closeLabel, children }: MobileMenuProps) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  function open() {
    dialog.current?.showModal();
    setIsOpen(true);
  }

  function close() {
    dialog.current?.close();
  }

  function closeOnNavigation({ target }: MouseEvent) {
    if (target instanceof Element && target.closest('a')) close();
  }

  return (
    <>
      <button
        type="button"
        aria-label={label}
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={open}
        className={BUTTON}
      >
        <Icon icon={Menu} />
      </button>
      {/* The click comes from a link inside, and the keyboard also fires it. */}
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
      <dialog
        ref={dialog}
        id={id}
        aria-label={label}
        onClose={() => {
          setIsOpen(false);
        }}
        onClick={closeOnNavigation}
        className="m-0 w-full max-w-none border-b border-border bg-bg px-6 pt-2 pb-6 text-fg shadow-raised backdrop:bg-fg/40"
      >
        <div className="flex justify-end">
          <button type="button" aria-label={closeLabel} onClick={close} className={BUTTON}>
            <Icon icon={X} />
          </button>
        </div>
        {children}
      </dialog>
    </>
  );
}
