import { FEATURE_HIGHLIGHTS } from '../data/restaurantData';

export function FeaturesSection() {
  return (
    <section className="py-section lg:py-section-lg bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md text-secondary uppercase">Our Promise</span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
            Why Dine With Us
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {FEATURE_HIGHLIGHTS.map((feature) => (
            <article
              key={feature.id}
              className="flex flex-col h-full p-gutter-lg rounded-lg bg-surface-container-lowest border border-outline-variant gap-gutter-md"
            >
              <div className="w-11 h-11 rounded-full bg-gold-subtle text-on-gold-subtle flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {feature.icon}
                </span>
              </div>
              <header>
                <h3 className="font-headline text-headline-sm text-on-surface">{feature.title}</h3>
              </header>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
