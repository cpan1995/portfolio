import { useEffect, useRef, useState } from 'react';
import type { AnimationEvent, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import './CrtModal.css';

type ModalPhase = 'closed' | 'opening' | 'open' | 'closing';

interface CrtModalProps {
  isOpen: boolean;
  onClose: () => void;
  content?: ReactNode;
  children?: ReactNode;
  ariaLabel?: string;
}

export default function CrtModal({
  isOpen,
  onClose,
  content,
  children,
  ariaLabel = 'Experience details',
}: CrtModalProps) {
  const [isRendered, setIsRendered] = useState(isOpen);
  const [phase, setPhase] = useState<ModalPhase>(isOpen ? 'opening' : 'closed');
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
      setIsRendered(true);
      setPhase('opening');
    } else if (isRendered) {
      setPhase('closing');
    }
  }, [isOpen, isRendered]);

  useEffect(() => {
    if (!isRendered) return undefined;

    const previousOverflow = document.body.style.overflow;
    const focusFrame = requestAnimationFrame(() => closeButtonRef.current?.focus());
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isRendered, onClose]);

  if (!isRendered) return null;

  const handleScreenAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;

    if (phase === 'opening') {
      setPhase('open');
    } else if (phase === 'closing') {
      setIsRendered(false);
      setPhase('closed');
      previousFocusRef.current?.focus?.();
    }
  };

  const requestClose = () => {
    if (phase !== 'closing') onClose();
  };

  return createPortal(
    <div
      className={`crt-modal crt-modal--${phase}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div className="crt-modal__set">
        <div
          className="crt-modal__screen"
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
          onAnimationEnd={handleScreenAnimationEnd}
        >
          <div className="crt-modal__flare" aria-hidden="true" />
          <div className="crt-modal__content">{content ?? children}</div>
        </div>
        <div className="crt-modal__center-glow" aria-hidden="true" />

        <button
          className="crt-modal__close"
          type="button"
          aria-label="Close modal"
          onClick={requestClose}
          ref={closeButtonRef}
        >
          <span aria-hidden="true">×</span>
        </button>
        <span className="crt-modal__power-light" aria-hidden="true" />
      </div>
    </div>,
    document.body,
  );
}
