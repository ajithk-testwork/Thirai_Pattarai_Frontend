import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryFrame } from '../../data/gallery';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  frames: GalleryFrame[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function LightboxModal({
  frames,
  activeIndex,
  onClose,
  onSelectIndex,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + frames.length) % frames.length);
      } else if (event.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % frames.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, frames.length, onClose, onSelectIndex]);

  const frame = activeIndex !== null ? frames[activeIndex] : null;

  return (
    <AnimatePresence>
      {activeIndex !== null && frame && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${frame.title} — Gallery Viewer`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-charcoal/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-w-5xl w-full bg-pure-white border border-supporting-border rounded-sm overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-supporting-border">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-label text-label-sm uppercase text-muted-blue shrink-0">
                  {frame.categoryLabel}
                </span>
                <span className="text-supporting-border" aria-hidden="true">
                  /
                </span>
                <h3 className="font-title text-title-md text-charcoal truncate">{frame.title}</h3>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="font-label text-label-sm text-on-surface-muted tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(frames.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close gallery viewer"
                  className="w-10 h-10 rounded-full border border-supporting-border flex items-center justify-center text-charcoal hover:bg-charcoal hover:text-pure-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative bg-soft-off-white flex items-center justify-center">
              <ResilientImage
                src={frame.image}
                alt={frame.imageAlt}
                priority
                className="w-full max-h-[68vh] object-contain"
              />

              {frames.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectIndex((activeIndex - 1 + frames.length) % frames.length)
                    }
                    aria-label="Previous photograph"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-pure-white/95 border border-supporting-border flex items-center justify-center text-charcoal hover:bg-muted-blue hover:text-pure-white hover:border-muted-blue transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectIndex((activeIndex + 1) % frames.length)}
                    aria-label="Next photograph"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-pure-white/95 border border-supporting-border flex items-center justify-center text-charcoal hover:bg-muted-blue hover:text-pure-white hover:border-muted-blue transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="px-gutter-lg py-gutter-md border-t border-supporting-border bg-pure-white">
              <p className="font-body text-body-sm text-on-surface-muted">{frame.note}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
