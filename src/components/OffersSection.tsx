import { SPECIAL_OFFERS, type SpecialOffer } from '../data/restaurantData';

interface OffersSectionProps {
  onSelectOffer: (offer: SpecialOffer) => void;
}

export function OffersSection({ onSelectOffer }: OffersSectionProps) {
  return (
    <section id="offers" className="py-section lg:py-section-lg bg-primary-container text-on-primary-container">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-gold uppercase">Curated Experiences</span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-primary text-balance">
              Seasonal Special Offers
            </h2>
            <p className="font-body text-body-md text-on-primary-container text-pretty">
              Fictional demonstration promotions showcasing curated café and evening dining packages.
            </p>
          </div>
          <span className="font-label text-label-sm text-gold border border-gold/50 rounded-full px-gutter-md py-gutter-xs self-start md:self-auto whitespace-nowrap">
            Demo Promotional Content
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {SPECIAL_OFFERS.map((offer) => (
            <article
              key={offer.id}
              className="flex flex-col justify-between p-gutter-xl rounded-lg bg-primary border border-gold/40 gap-gutter-lg"
            >
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-gold uppercase">{offer.schedule}</span>
                <h3 className="font-headline text-headline-sm text-on-primary">{offer.title}</h3>
                <p className="font-body text-body-sm text-on-primary-container text-pretty">
                  {offer.description}
                </p>
              </div>
              <div className="flex items-baseline justify-between pt-gutter-md border-t border-gold/30">
                <span className="font-headline text-headline-sm text-gold tabular-nums">
                  {offer.priceInr}
                </span>
                <a
                  href="#reservations"
                  onClick={() => onSelectOffer(offer)}
                  className="font-label text-label-lg text-on-primary hover:text-gold transition-colors duration-state-change whitespace-nowrap"
                >
                  Enquire Now →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
