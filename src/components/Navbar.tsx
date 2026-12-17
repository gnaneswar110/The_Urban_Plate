import { useState } from 'react';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reservations', label: 'Reservations' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-lg">
        <a
          href="#home"
          className="flex items-center gap-gutter-sm group focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold rounded shrink-0"
        >
          <span className="w-10 h-10 rounded-full bg-primary text-gold flex items-center justify-center shrink-0 transition-transform duration-state-change ease-state-change group-hover:scale-105">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              restaurant
            </span>
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-headline-sm text-primary leading-none whitespace-nowrap">
              The Urban Plate
            </span>
            <span className="font-label text-label-sm text-on-surface-variant uppercase whitespace-nowrap">
              Restaurant &amp; Café
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-on-surface hover:text-secondary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-md shrink-0">
          <a
            href="#reservations"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold whitespace-nowrap shrink-0"
          >
            <span>Book a Table</span>
          </a>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface transition-colors duration-state-change hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-outline-variant bg-surface px-gutter-lg py-gutter-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-md">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className="font-label text-label-lg text-on-surface py-gutter-xs hover:text-secondary"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reservations"
              onClick={closeMobileMenu}
              className="mt-gutter-xs inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-md font-label text-label-lg"
            >
              <span>Book a Table</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
