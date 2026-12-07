import { useEffect, useRef } from 'react';

let openModalCount = 0;
let previousBodyOverflow = '';
let previousHtmlOverflow = '';
const escapeHandlers: Array<() => void> = [];

function lockScroll() {
  if (typeof document === 'undefined') return;
  if (openModalCount === 0) {
    previousBodyOverflow = document.body.style.overflow;
    previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
  }
  openModalCount += 1;
}

function unlockScroll() {
  if (typeof document === 'undefined') return;
  openModalCount = Math.max(0, openModalCount - 1);
  if (openModalCount === 0) {
    document.body.style.overflow = previousBodyOverflow;
    document.documentElement.style.overflow = previousHtmlOverflow;
  }
}

export function useModalEffects(isOpen: boolean, onClose: () => void) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen || typeof window === 'undefined') return;

    lockScroll();

    const handler = () => {
      onCloseRef.current();
    };
    escapeHandlers.push(handler);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const topHandler = escapeHandlers[escapeHandlers.length - 1];
        if (topHandler === handler) {
          e.preventDefault();
          handler();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      const idx = escapeHandlers.lastIndexOf(handler);
      if (idx !== -1) {
        escapeHandlers.splice(idx, 1);
      }
      unlockScroll();
    };
  }, [isOpen]);
}
