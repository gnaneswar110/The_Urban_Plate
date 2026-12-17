import { useState } from 'react';
import { IMAGES } from '../data/restaurantData';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="relative overflow-hidden bg-primary">
      <div className="absolute inset-0">
        {!imgError ? (
          <img
            src={IMAGES.heroTable}
            alt="Artisanal dining table at The Urban Plate with gourmet dishes and warm candlelight"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary via-primary-container to-primary" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/45" />
      </div>

      <div className="relative max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl py-section lg:py-section-lg min-h-[540px] lg:min-h-[640px] flex items-center">
        <div className="max-w-2xl flex flex-col gap-gutter-lg">
          <div className="inline-flex items-center gap-gutter-sm self-start rounded-full border border-gold/50 bg-primary-container/80 px-gutter-md py-gutter-xs animate-hero-enter">
            <span className="material-symbols-outlined text-label-md text-gold" aria-hidden="true">
              auto_awesome
            </span>
            <span className="font-label text-label-md text-on-primary-container uppercase">
              Banjara Hills, Hyderabad · Demo Experience
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance animate-hero-enter">
            Good Food. Great Moments.
          </h1>

          <p className="font-body text-body-lg text-on-primary-container max-w-xl text-pretty animate-hero-enter-delay">
            Discover delicious flavours, freshly prepared dishes and unforgettable dining experiences at The Urban Plate.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm animate-hero-enter-delay">
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-gold text-on-gold px-gutter-xl py-gutter-md font-label text-label-lg transition-transform duration-state-change ease-state-change hover:bg-secondary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface active:scale-95 whitespace-nowrap"
            >
              <span>Explore Our Menu</span>
            </a>

            <a
              href="#reservations"
              className="inline-flex items-center justify-center gap-gutter-sm rounded-full border border-on-primary-container/60 bg-primary/40 text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-on-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold whitespace-nowrap"
            >
              <span>Reserve a Table</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
