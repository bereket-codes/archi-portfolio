import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LightboxImage {
  src: string;
  caption?: string;
}

export function Lightbox({
  images,
  index,
  onClose,
  title,
}: {
  images: LightboxImage[];
  index: number;
  onClose: () => void;
  title?: string;
}) {
  const [current, setCurrent] = useState(index);

  const next = useCallback(() => setCurrent((value) => (value + 1) % images.length), [images.length]);
  const prev = useCallback(() => setCurrent((value) => (value - 1 + images.length) % images.length), [images.length]);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [next, prev, onClose]);

  const image = images[current];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[80] flex flex-col bg-ink/96 text-paper"
      role="dialog"
      aria-modal="true"
      aria-label={title ? `${title} — image viewer` : "Image viewer"}
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <div className="min-w-0">
          <p className="font-display text-[11px] uppercase tracking-wider2 text-paper/50">{title ?? "Gallery"}</p>
          {image?.caption ? <p className="mt-1 truncate font-display text-[13px] text-paper/85">{image.caption}</p> : null}
        </div>
        <div className="flex items-center gap-4">
          <span className="font-display text-[12px] tabular-nums text-paper/60">
            {String(current + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center border border-paper/20 transition-colors hover:bg-paper hover:text-ink"
            aria-label="Close image viewer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-4 sm:px-16">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={image?.src}
            src={image?.src}
            alt={image?.caption ?? ""}
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-full max-w-full object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </AnimatePresence>

        {images.length > 1 ? (
          <>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                prev();
              }}
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-paper/20 bg-ink/40 backdrop-blur transition-colors hover:bg-paper hover:text-ink sm:left-6"
              aria-label="Previous image"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                next();
              }}
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-paper/20 bg-ink/40 backdrop-blur transition-colors hover:bg-paper hover:text-ink sm:right-6"
              aria-label="Next image"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </>
        ) : null}
      </div>

      {images.length > 1 ? (
        <div className="flex gap-2 overflow-x-auto px-5 pb-5 sm:px-8" onClick={(event) => event.stopPropagation()}>
          {images.map((item, itemIndex) => (
            <button
              key={`${item.src}-${itemIndex}`}
              type="button"
              onClick={() => setCurrent(itemIndex)}
              className={cn(
                "h-14 w-20 shrink-0 overflow-hidden border transition-opacity",
                itemIndex === current ? "border-paper opacity-100" : "border-transparent opacity-45 hover:opacity-80",
              )}
              aria-label={`Show image ${itemIndex + 1}`}
              aria-current={itemIndex === current}
            >
              <img src={item.src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </motion.div>
  );
}
