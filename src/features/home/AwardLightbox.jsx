import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function AwardLightbox({ item, photoIndex, onChangePhoto, onClose }) {
  const photos = item?.photos ?? [];
  const activePhoto = photos[photoIndex] ?? photos[0];
  const hasMultiplePhotos = photos.length > 1;

  useEffect(() => {
    if (!item) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (hasMultiplePhotos && event.key === 'ArrowRight') {
        onChangePhoto((photoIndex + 1) % photos.length);
      } else if (hasMultiplePhotos && event.key === 'ArrowLeft') {
        onChangePhoto((photoIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, photoIndex, photos.length, hasMultiplePhotos, onChangePhoto, onClose]);

  return (
    <AnimatePresence>
      {item && activePhoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="award-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo preview"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-zinc-950/80 text-zinc-200 backdrop-blur transition hover:border-lime-400/60 hover:text-lime-300"
            >
              <X size={18} />
            </button>

            <div className="relative flex min-h-[260px] flex-1 items-center justify-center bg-zinc-900/90 p-3 sm:p-5">
              <img
                src={activePhoto.lightboxSrc ?? activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[58vh] w-auto max-w-full rounded-2xl object-contain shadow-lg"
              />

              {hasMultiplePhotos && (
                <>
                  <button
                    type="button"
                    onClick={() => onChangePhoto((photoIndex - 1 + photos.length) % photos.length)}
                    aria-label="Previous photo"
                    className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-zinc-950/80 text-white backdrop-blur transition hover:border-lime-400/60 hover:text-lime-300"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangePhoto((photoIndex + 1) % photos.length)}
                    aria-label="Next photo"
                    className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-zinc-950/80 text-white backdrop-blur transition hover:border-lime-400/60 hover:text-lime-300"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-white/10 p-6 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-lime-400/25 bg-lime-400/10 px-3 py-1 text-xs font-semibold text-lime-300">
                  <Award size={13} />
                  {item.badge}
                </span>

                {hasMultiplePhotos && (
                  <div className="flex items-center gap-2">
                    {photos.map((photo, index) => (
                      <button
                        key={photo.caption}
                        type="button"
                        onClick={() => onChangePhoto(index)}
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                          index === photoIndex
                            ? 'bg-lime-400 text-zinc-950'
                            : 'border border-white/15 text-zinc-400 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        Photo {index + 1}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <h3 id="award-modal-title" className="mt-3 text-xl font-bold text-white sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-lime-300">
                {item.organization} · {item.date}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">{item.description}</p>
              {activePhoto.caption && (
                <p className="mt-3 text-xs text-zinc-500">{activePhoto.caption}</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
