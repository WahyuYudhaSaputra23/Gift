import { useEffect } from "react";

export default function Lightbox({ open, src, alt, onClose, onPrev, onNext, counter }) {
  useEffect(() => {
    const onKey = (e) => {
      if (!open) return;
      if (e.key === "Escape") onClose?.();
      if (e.key === "ArrowLeft") onPrev?.();
      if (e.key === "ArrowRight") onNext?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, onPrev, onNext]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
      <button
        className="absolute top-4 right-4 text-white text-xl px-3 py-1 rounded-xl bg-white/20 hover:bg-white/30"
        onClick={onClose}
        aria-label="Close"
      >✕</button>

      <button className="absolute left-4 text-white text-2xl px-3 py-1 rounded-xl bg-white/20 hover:bg-white/30"
        onClick={onPrev} aria-label="Previous">←</button>

      <img src={src} alt={alt} className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl shadow-xl" />

      <button className="absolute right-4 text-white text-2xl px-3 py-1 rounded-xl bg-white/20 hover:bg-white/30"
        style={{right: '1rem'}} onClick={onNext} aria-label="Next">→</button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/90 text-sm">
        {counter}
      </div>
    </div>
  );
}
