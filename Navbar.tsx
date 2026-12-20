import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
          mobileOpen
            ? 'max-md:bg-[#FFFFFF] max-md:backdrop-blur-none max-md:border-b max-md:border-[#E5DAC8] '
            : ''
        }${
          scrolled
            ? 'bg-ivory-50/95 backdrop-blur-md border-b border-cream-300 shadow-[0_6px_28px_-18px_rgba(42,33,26,0.2)]'
            : 'bg-ivory-50/88 backdrop-blur-sm border-b border-gold-300/35'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1240px] items-center justify-between gap-8 px-6 md:px-10">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#home"
            className="font-serif text-[26px] font-semibold tracking-wide text-espresso-900 whitespace-nowrap shrink-0 transition-colors hover:text-gold-600"
          >
            The Royal Rasoi
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 text-sm font-medium tracking-wide text-espresso-700 hover:text-espresso-950 transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-gold-500 transition-transform duration-200 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary CTA action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center justify-center rounded-sm bg-gold-600 px-5 py-2.5 text-sm font-medium tracking-wide text-ivory-50 transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-700 hover:shadow-[0_10px_24px_-12px_rgba(147,109,40,0.65)] whitespace-nowrap shrink-0"
            >
              Reserve a Table
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center text-[#493526] hover:text-gold-600 active:text-gold-700 transition-colors"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Solid white mobile dropdown menu rendered outside header so backdrop-filter never clips fixed positioning */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={handleLinkClick}
            className="md:hidden fixed inset-0 top-[74px] z-[55] bg-[#493526]/15"
          />
          <div className="md:hidden fixed inset-x-0 top-[74px] z-[60] bg-[#FFFFFF] border-t border-[#E5DAC8] px-6 py-6 shadow-[0_20px_44px_-12px_rgba(73,53,38,0.22)]">
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="border-b border-[#EDE3D2] px-2 py-4 font-serif text-2xl font-medium text-[#493526] transition-colors hover:bg-[#FAF6EF] hover:text-[#936D28] active:bg-[#F4EDE2] active:text-[#7A581C]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="mt-6 inline-flex h-12 items-center justify-center rounded-sm bg-gold-600 px-6 text-sm font-medium tracking-wide text-[#FFFFFF] transition-colors hover:bg-gold-700 active:bg-gold-700"
              >
                Reserve a Table
              </a>
            </nav>
          </div>
        </>
      )}
    </>
  );
}
