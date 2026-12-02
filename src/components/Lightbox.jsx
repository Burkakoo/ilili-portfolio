import { useCallback, useEffect, useState } from 'react';
import { X, ZoomIn, ZoomOut, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

function LightboxDialog({ items, initialIndex, onClose }) {
  const [index, setIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);

  const current = items[index];

  const handlePrev = useCallback(() => {
    setZoom(1);
    setIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  const handleNext = useCallback(() => {
    setZoom(1);
    setIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const zoomIn = useCallback(() => {
    setZoom((z) => Math.min(3, +(z + 0.5).toFixed(2)));
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((z) => Math.max(1, +(z - 0.5).toFixed(2)));
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft' && items.length > 1) handlePrev();
      else if (e.key === 'ArrowRight' && items.length > 1) handleNext();
      else if (e.key === '+' || e.key === '=') zoomIn();
      else if (e.key === '-') zoomOut();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [items.length, onClose, handlePrev, handleNext, zoomIn, zoomOut]);

  if (!current) return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={current.title || 'Image Lightbox'}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex flex-col bg-black/92 backdrop-blur-xs"
    >
      {/* Top Controls Bar */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
        <div className="min-w-0 pr-4">
          <p className="truncate text-sm sm:text-base font-semibold text-white">
            {current.title}
          </p>
          <p className="truncate text-xs text-white/70">
            {current.caption} · {index + 1} / {items.length}
          </p>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={zoomOut}
            disabled={zoom <= 1}
            aria-label="Zoom out"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white/85 transition-colors hover:bg-white/10 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
          >
            <ZoomOut className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
          <span className="min-w-[3.2rem] text-center text-xs font-medium text-white/85">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={zoomIn}
            disabled={zoom >= 3}
            aria-label="Zoom in"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white/85 transition-colors hover:bg-white/10 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
          >
            <ZoomIn className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
          {zoom > 1 && (
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Reset zoom"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white/85 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Image Viewport */}
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className="relative flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8"
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous drawing"
            className="fixed left-3 sm:left-6 top-1/2 z-10 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white ring-1 ring-white/20 transition-colors hover:bg-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
        )}

        <div
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'center center',
          }}
          className={`transition-transform duration-200 ease-out ${
            current.isCad
              ? 'rounded-xl bg-white p-4 sm:p-6 shadow-2xl ring-1 ring-white/15 max-w-5xl w-full'
              : 'max-w-6xl'
          }`}
        >
          <img
            src={current.src}
            alt={current.title}
            decoding="async"
            className="max-h-[78vh] w-auto max-w-full rounded-lg object-contain mx-auto select-none"
          />
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next drawing"
            className="fixed right-3 sm:right-6 top-1/2 z-10 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white ring-1 ring-white/20 transition-colors hover:bg-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        )}
      </div>
    </motion.div>
  );
}

export default function Lightbox({ state, onClose }) {
  const items = state?.items || [];
  const isOpen = Boolean(state && items.length > 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <LightboxDialog
          key={`${state.index}-${items[0]?.src}`}
          items={items}
          initialIndex={state.index ?? 0}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}
