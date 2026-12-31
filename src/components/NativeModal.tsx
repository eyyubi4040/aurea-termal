import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface NativeModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}

/**
 * Accessible modal built on native <dialog> following Modern Web Guidance:
 * - Uses showModal() for native top-layer, inert backdrop, focus trap & Esc dismissal
 * - Uses closedby="any" with Safari pointer-outside fallback
 * - Does not duplicate role="dialog" or aria-modal
 */
export function NativeModal({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidthClass = "max-w-2xl",
}: NativeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = React.useId();
  const { t } = useLanguage();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    // Light dismiss fallback for browsers lacking closedby="any" (e.g., Safari)
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      className={`w-full ${maxWidthClass} rounded-2xl bg-[#FAF8F4] text-[#171513] shadow-2xl border border-[#171513]/10 overflow-hidden`}
    >
      {open && (
        <div className="flex flex-col max-h-[88dvh]">
          <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#171513]/10 bg-[#F6F3ED]">
            <div>
              <h1 id={titleId} className="font-display text-2xl sm:text-3xl font-semibold text-[#171513] leading-tight">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-1 text-sm text-[#57524A]">{subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={t.nav.closeModal}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#171513]/12 bg-white/80 text-[#171513] hover:bg-[#141210] hover:text-white transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="overflow-y-auto px-6 py-6">{children}</div>
        </div>
      )}
    </dialog>
  );
}
