import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { DishItem, EXTENDED_MENU, FEATURED_DISHES, formatINR } from '../data/restaurantData';
import { DishModal } from './DishModal';
import { SafeImage } from './SafeImage';

export function FeaturedMenu() {
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);
  const [showFullMenu, setShowFullMenu] = useState(false);

  return (
    <section
      id="menu"
      className="border-t border-cream-300/70 bg-ivory-50 py-24 text-espresso-900 md:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        {/* Section header */}
        <div className="reveal-block flex flex-col justify-between gap-6 border-b border-cream-300 pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium tracking-wide text-gold-700">Signature Dishes</p>
            <h2
              className="mt-3 font-serif font-medium leading-[1.12] text-espresso-950"
              style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.35rem)' }}
            >
              House Favorites From Our Kitchen
            </h2>
          </div>

          <p className="max-w-sm text-[15px] leading-relaxed text-espresso-500">
            Four enduring plates that define our table. Select any dish to view tasting notes,
            spice profile, and recommended pairings.
          </p>
        </div>

        {/* 4 Featured Food Cards */}
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_DISHES.map((dish, index) => (
            <article
              key={dish.id}
              className="reveal-block h-full"
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <button
                type="button"
                onClick={() => setSelectedDish(dish)}
                className="card-luxury group flex h-full w-full flex-col overflow-hidden rounded-sm border border-cream-300 bg-[#fffdf9] text-left focus-visible:outline-gold-600"
              >
                {/* Uniform 4:3 food photography */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-200">
                  <SafeImage
                    src={dish.image}
                    alt={dish.imageAlt}
                    fallbackLabel={dish.name}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  />
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  {/* Unboxed clean metadata */}
                  <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-gold-700">
                    <span>{dish.region}</span>
                    <span aria-hidden="true" className="text-cream-300">
                      ·
                    </span>
                    <span className="font-normal text-espresso-500">{dish.dietary}</span>
                  </div>

                  {/* Dish title & aligned INR price */}
                  <div className="mt-2.5 flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-[23px] font-semibold leading-snug text-espresso-950 transition-colors group-hover:text-gold-700">
                      {dish.name}
                    </h3>
                    <span className="font-serif text-[21px] font-semibold tabular-nums text-espresso-900 shrink-0">
                      {formatINR(dish.price)}
                    </span>
                  </div>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-espresso-700">
                    {dish.shortDescription}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-cream-200 pt-3.5 text-xs font-medium tracking-wide text-espresso-500 transition-colors group-hover:border-gold-300 group-hover:text-gold-700">
                    <span>Tasting notes</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>

        {/* Expandable typographic evening menu */}
        <div className="mt-16 flex flex-col items-center">
          <button
            type="button"
            onClick={() => setShowFullMenu((prev) => !prev)}
            aria-expanded={showFullMenu}
            className="inline-flex h-12 items-center gap-2.5 rounded-sm border border-gold-500/70 bg-cream-100/60 px-7 text-sm font-medium tracking-wide text-espresso-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-600 hover:bg-cream-100 whitespace-nowrap"
          >
            <span>{showFullMenu ? 'Hide Evening Selections' : 'View Evening Selections'}</span>
            {showFullMenu ? (
              <ChevronUp className="h-4 w-4 text-gold-700" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 text-gold-700" aria-hidden="true" />
            )}
          </button>

          {showFullMenu && (
            <div className="mt-12 grid w-full grid-cols-1 gap-12 rounded-sm border border-cream-300 bg-cream-100/70 p-8 md:grid-cols-2 md:gap-16 md:p-12">
              {EXTENDED_MENU.map((category) => (
                <div key={category.title}>
                  <h3 className="font-serif text-[26px] font-semibold text-espresso-950">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-sm text-espresso-500">{category.subtitle}</p>

                  <ul className="mt-7 divide-y divide-cream-300/80">
                    {category.items.map((item) => (
                      <li key={item.name} className="py-5 first:pt-0 last:pb-0">
                        <div className="flex items-baseline justify-between gap-4">
                          <h4 className="font-serif text-xl font-semibold text-espresso-950">
                            {item.name}
                          </h4>
                          <span className="font-serif text-lg font-semibold tabular-nums text-gold-700 shrink-0">
                            {formatINR(item.price)}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-espresso-700">
                          {item.description}
                        </p>
                        {item.note && (
                          <p className="mt-1.5 text-xs font-medium text-gold-700">{item.note}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </section>
  );
}
