import { RESTAURANT_IMAGES } from '../data/restaurantData';
import { SafeImage } from './SafeImage';

const HIGHLIGHTS = [
  { value: '12', label: 'Years serving the Garden District' },
  { value: '28', label: 'Whole spices roasted and ground daily' },
  { value: '6', label: 'Regional Indian kitchens represented' },
];

export function AboutSection() {
  return (
    <section id="about" className="border-t border-cream-300/70 bg-cream-100 py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-stretch gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Story Column */}
          <div className="reveal-block flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium tracking-wide text-gold-700">Our Story</p>

            <h2
              className="mt-3 font-serif font-medium leading-[1.12] text-espresso-950"
              style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.35rem)' }}
            >
              A Warm Sanctuary of Spice, Smoke, and Memory
            </h2>

            <div className="my-7 h-[1.5px] w-16 bg-gold-400" aria-hidden="true" />

            <p className="max-w-[58ch] text-base leading-relaxed text-espresso-700 md:text-[17px]">
              Founded by siblings Meera and Vikram Kapoor, The Royal Rasoi brings the unhurried rhythm
              of Indian home and banquet cooking to a serene, sunlit dining room. Every morning
              begins with whole Tellicherry peppercorns, green cardamom, and Kashmiri chilies
              toasted over cast iron and ground fresh to order.
            </p>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-espresso-700 md:text-[17px]">
              From charcoal-blistered breads lifted straight from our clay tandoor to saffron dum
              biryani sealed in earthen pots, each plate honors generational craft while celebrating
              seasonal produce.
            </p>

            {/* Unboxed editorial highlights with tabular numerals */}
            <dl className="mt-12 grid grid-cols-1 gap-8 border-t border-cream-300 pt-9 sm:grid-cols-3">
              {HIGHLIGHTS.map((item) => (
                <div key={item.label}>
                  <dt className="font-serif text-4xl font-semibold tabular-nums text-gold-700">
                    {item.value}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-snug text-espresso-500">{item.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Interior Photography Column */}
          <div className="reveal-block lg:col-span-6">
            <div className="relative h-full min-h-[420px] overflow-hidden rounded-sm border border-cream-300 bg-cream-200 p-2.5 shadow-[0_20px_48px_-28px_rgba(42,33,26,0.22)]">
              <div className="h-full w-full overflow-hidden rounded-[2px]">
                <SafeImage
                  src={RESTAURANT_IMAGES.ambiance}
                  alt="The Royal Rasoi dining room featuring cream limewash arches, brass pendant lamps, and warm evening light"
                  fallbackLabel="The Dining Room"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
