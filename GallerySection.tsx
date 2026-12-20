import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/restaurantData';
import { SafeImage } from './SafeImage';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => setActiveIndex(null), []);
  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);
  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, handleClose, handlePrev, handleNext]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="gallery" className="border-t border-cream-300/70 bg-cream-100 py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        {/* Header */}
        <div className="reveal-block flex flex-col justify-between gap-5 border-b border-cream-300 pb-9 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium tracking-wide text-gold-700">Gallery</p>
            <h2
              className="mt-3 font-serif font-medium leading-[1.12] text-espresso-950"
              style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.35rem)' }}
            >
              Moments From the Table
            </h2>
          </div>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {GALLERY_ITEMS.map((item, idx) => {
            const isHeroSpan = idx === 0;
            const isTallSpan = idx === 1;
            return (
              <figure
                key={item.id}
                className={`reveal-block group relative overflow-hidden rounded-sm border border-cream-300/90 bg-cream-200 ${
                  isHeroSpan ? 'sm:col-span-2 aspect-[16/9] lg:aspect-[16/9]' : ''
                } ${isTallSpan ? 'aspect-[4/3] lg:row-span-2 lg:aspect-auto' : ''} ${
                  !isHeroSpan && !isTallSpan ? 'aspect-[4/3]' : ''
                }`}
                style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Open gallery image: ${item.title}`}
                  className="block h-full w-full text-left"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    fallbackLabel={item.title}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  {/* Soft warm translucent cream caption bar on hover */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-espresso-950/72 via-espresso-950/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-6 opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <span className="block font-serif text-xl font-medium text-ivory-50">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-ivory-100/90">
                      {item.caption}
                    </span>
                  </figcaption>
                </button>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Light Warm-Ivory Interactive Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ivory-50/96 p-4 backdrop-blur-md md:p-10"
          onClick={handleClose}
        >
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close gallery viewer"
            className="absolute right-5 top-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-cream-300 bg-ivory-50 text-espresso-900 transition-colors hover:border-gold-500 hover:text-gold-700"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-cream-300 bg-ivory-50/95 text-espresso-900 transition-colors hover:border-gold-500 hover:text-gold-700 md:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-cream-300 bg-ivory-50/95 text-espresso-900 transition-colors hover:border-gold-500 hover:text-gold-700 md:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div
            className="flex max-h-[88vh] w-full max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative max-h-[72vh] w-full overflow-hidden rounded-sm border border-cream-300 bg-cream-100 p-2 shadow-[0_24px_60px_-24px_rgba(42,33,26,0.25)]">
              <SafeImage
                src={activeItem.image}
                alt={activeItem.alt}
                fallbackLabel={activeItem.title}
                className="mx-auto max-h-[68vh] w-full object-contain"
              />
            </div>
            <div className="mt-5 flex w-full flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-espresso-950">
                  {activeItem.title}
                </h3>
                <p className="mt-0.5 text-sm text-espresso-500">{activeItem.caption}</p>
              </div>
              <span className="text-xs font-medium tabular-nums tracking-wide text-gold-700 shrink-0">
                {activeIndex + 1} / {GALLERY_ITEMS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
