import { ArrowRight, ChevronDown } from 'lucide-react';
import { RESTAURANT_IMAGES } from '../data/restaurantData';
import { SafeImage } from './SafeImage';

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] w-full items-center overflow-hidden bg-ivory-100 pb-20 pt-28 md:pb-24 md:pt-32"
    >
      {/* Full-width sunlit Indian food photography */}
      <div className="absolute inset-0">
        <SafeImage
          src={RESTAURANT_IMAGES.heroIvory}
          alt="Sunlit Indian feast on warm cream travertine marble with brass bowls of butter chicken, saffron biryani, garlic naan, and chutneys"
          loading="eager"
          fallbackLabel="The Royal Rasoi Kitchen"
          className="h-full w-full object-cover object-right md:object-center"
        />
        {/* Luminous warm ivory scrim on left for effortless reading */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ivory-50/95 via-ivory-50/82 to-ivory-50/15 md:via-ivory-50/72 md:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ivory-50/80 via-transparent to-ivory-50/30"
        />
      </div>

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 md:px-10">
        <div className="max-w-xl lg:max-w-2xl">
          <div className="hero-fade-in mb-5 flex items-center gap-3 text-sm font-medium tracking-wide text-gold-700">
            <span>Est. 2014</span>
            <span aria-hidden="true" className="text-gold-400">
              ·
            </span>
            <span>Fine Indian Dining</span>
          </div>

          <h1
            className="hero-fade-in-delay-1 font-serif font-medium leading-[1.06] tracking-[-0.015em] text-espresso-950"
            style={{ fontSize: 'clamp(2.85rem, 5.4vw, 4.85rem)' }}
          >
            A Taste of Tradition, A Touch of Perfection
          </h1>

          <p className="hero-fade-in-delay-2 mt-6 max-w-lg text-base leading-relaxed text-espresso-700 md:text-lg">
            Experience the rich flavours of authentic Indian cuisine, crafted with fresh
            ingredients, traditional spices, and a passion for bringing people together over
            unforgettable meals.
          </p>

          <div className="hero-fade-in-delay-3 mt-10 flex flex-wrap items-center gap-6">
            <a
              href="#menu"
              className="group inline-flex h-12 items-center gap-2.5 rounded-sm bg-gold-600 px-8 text-sm font-medium tracking-wide text-ivory-50 transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-700 hover:shadow-[0_14px_28px_-14px_rgba(147,109,40,0.75)] whitespace-nowrap shrink-0"
            >
              <span>Explore Our Menu</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="group relative py-2 text-sm font-medium tracking-wide text-espresso-900 transition-colors hover:text-gold-700 whitespace-nowrap shrink-0"
            >
              Book a Table
              <span
                aria-hidden="true"
                className="block h-[1.5px] w-full bg-gold-400/75 transition-colors group-hover:bg-gold-600"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to our story"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium tracking-wide text-espresso-500 transition-colors hover:text-gold-700 md:flex"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
}
