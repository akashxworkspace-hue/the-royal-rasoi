import { RESTAURANT_INFO } from '../data/restaurantData';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-gold-400/45 bg-cream-200 text-espresso-700">
      <div className="mx-auto max-w-[1240px] px-6 py-16 md:px-10 md:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              className="font-serif text-3xl font-semibold tracking-wide text-espresso-950 transition-colors hover:text-gold-700"
            >
              {RESTAURANT_INFO.name}
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-espresso-700">
              Contemporary Indian cooking rooted in whole spices, earthen clay ovens, and warm
              table hospitality.
            </p>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider text-gold-700">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-espresso-700 transition-colors hover:text-gold-700"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-gold-700">Dining Hours</h3>
            <dl className="mt-4 space-y-2.5 text-sm">
              {RESTAURANT_INFO.hours.map((entry) => (
                <div key={entry.days} className="flex items-center justify-between gap-4">
                  <dt className="text-espresso-500">{entry.days}</dt>
                  <dd className="font-medium tabular-nums text-espresso-900">{entry.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Visit column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider text-gold-700">Visit</h3>
            <address className="mt-4 space-y-2.5 text-sm not-italic text-espresso-700">
              <p>
                {RESTAURANT_INFO.address}
                <br />
                {RESTAURANT_INFO.city}
              </p>
              <p className="tabular-nums">
                <a
                  href={`tel:${RESTAURANT_INFO.phone.replace(/[^\d+]/g, '')}`}
                  className="font-medium text-espresso-900 transition-colors hover:text-gold-700"
                >
                  {RESTAURANT_INFO.phone}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-cream-300 pt-8 text-xs text-espresso-500 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} The Royal Rasoi. All rights reserved.</p>
          <p>Garden District, Bengaluru</p>
        </div>
      </div>
    </footer>
  );
}
