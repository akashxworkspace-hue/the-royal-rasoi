import { useEffect } from 'react';
import { Flame, Wine, X } from 'lucide-react';
import { DishItem, formatINR } from '../data/restaurantData';
import { SafeImage } from './SafeImage';

interface DishModalProps {
  dish: DishItem | null;
  onClose: () => void;
}

export function DishModal({ dish, onClose }: DishModalProps) {
  useEffect(() => {
    if (!dish) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [dish, onClose]);

  if (!dish) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-espresso-900/45 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-sm border border-cream-300 bg-ivory-50 shadow-[0_30px_70px_-24px_rgba(42,33,26,0.35)] md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dish details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-cream-300 bg-ivory-50/92 text-espresso-900 transition-colors hover:border-gold-500 hover:text-gold-700"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image side */}
        <div className="aspect-[4/3] bg-cream-200 md:col-span-6 md:aspect-auto md:min-h-[460px]">
          <SafeImage
            src={dish.image}
            alt={dish.imageAlt}
            fallbackLabel={dish.name}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Details side */}
        <div className="flex flex-col justify-between p-7 md:col-span-6 md:p-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-gold-700">
              <span>{dish.region}</span>
              <span aria-hidden="true" className="text-cream-300">
                ·
              </span>
              <span className="font-normal text-espresso-500">{dish.dietary}</span>
            </div>

            <div className="mt-2 flex items-baseline justify-between gap-4">
              <h3
                id="dish-modal-title"
                className="font-serif text-3xl font-semibold leading-tight text-espresso-950"
              >
                {dish.name}
              </h3>
              <span className="font-serif text-2xl font-semibold tabular-nums text-gold-700 shrink-0">
                {formatINR(dish.price)}
              </span>
            </div>

            <div className="my-5 h-[1.5px] w-12 bg-gold-400" aria-hidden="true" />

            <p className="text-[15px] leading-relaxed text-espresso-700">{dish.fullDescription}</p>

            <dl className="mt-7 space-y-3 border-t border-cream-300 pt-5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="flex items-center gap-2 text-espresso-500">
                  <Flame className="h-4 w-4 text-gold-600" aria-hidden="true" />
                  <span>Spice profile</span>
                </dt>
                <dd className="font-medium text-espresso-900">{dish.spiceLevel}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="flex items-center gap-2 text-espresso-500 shrink-0">
                  <Wine className="h-4 w-4 text-gold-600" aria-hidden="true" />
                  <span>Recommended pairing</span>
                </dt>
                <dd className="text-right font-medium text-espresso-900">{dish.pairing}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-espresso-500 shrink-0">Allergens</dt>
                <dd className="text-right text-espresso-700">{dish.allergens}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex h-11 flex-1 items-center justify-center rounded-sm bg-gold-600 px-5 text-sm font-medium tracking-wide text-ivory-50 transition-colors hover:bg-gold-700 whitespace-nowrap"
            >
              Reserve for Dinner
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-11 items-center justify-center rounded-sm border border-cream-300 bg-cream-100/70 px-5 text-sm font-medium text-espresso-900 transition-colors hover:border-gold-500 whitespace-nowrap"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
