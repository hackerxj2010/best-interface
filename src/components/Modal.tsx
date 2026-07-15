import { X } from "lucide-react";
import type React from "react";
import { useEffect, useRef } from "react";
import { Button } from "./Button";
import { useI18n } from "../i18n";

interface Props {
  title: string;
  description?: string;
  onClose: () => void;
  children: React.ReactNode;
  width?:
    | "max-w-sm"
    | "max-w-md"
    | "max-w-lg"
    | "max-w-xl"
    | "max-w-2xl"
    | "max-w-3xl";
  footer?: React.ReactNode;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function Modal({
  title,
  description,
  onClose,
  children,
  width = "max-w-lg",
  footer,
}: Props) {
  const { t } = useI18n();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    previouslyFocused.current = document.activeElement as HTMLElement | null;

    const panel = panelRef.current;
    // Move focus into the dialog
    const focusable = panel?.querySelectorAll<HTMLElement>(FOCUSABLE);
    if (focusable && focusable.length > 0) {
      focusable[0].focus();
    } else {
      panel?.focus();
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const items = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((el) => el.offsetParent !== null);
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      // Restore focus to the element that opened the dialog
      previouslyFocused.current?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className={`w-full ${width} rounded-2xl border border-(--border) max-h-[85vh] flex flex-col bg-(--bg-elevated) animate-slide-up shadow-2xl shadow-black/20 outline-none`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby={description ? "modal-description" : undefined}
      >
        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-6 pb-2">
          <div className="flex-1 min-w-0">
            <h2
              id="modal-title"
              className="text-lg font-semibold text-(--text-primary)"
            >
              {title}
            </h2>
            {description && (
              <p
                id="modal-description"
                className="mt-1.5 text-sm text-(--text-secondary)"
              >
                {description}
              </p>
            )}
          </div>
          <Button
            variant="icon"
            size="sm"
            onClick={onClose}
            title={t["modal.close"]}
            aria-label={t["modal.close"]}
            className="ml-4"
          >
            <X size={18} />
          </Button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto px-6 py-4">{children}</div>

        {/* Footer */}
        {footer && (
          <div className="px-6 py-4 border-t border-(--border) shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
