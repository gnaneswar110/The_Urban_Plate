import { IMAGES } from '../data/restaurantData';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section id="about" className="py-section lg:py-section-lg bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section-sm items-center">
        <div className="lg:col-span-6">
          <div className="relative rounded-xl overflow-hidden border border-outline-variant bg-surface-container aspect-[4/3]">
            <SafeImage
              src={IMAGES.aboutInterior}
              alt="Warm modern interior of The Urban Plate with forest green velvet seating and brass pendant lamps"
              className="w-full h-full object-cover"
              fallbackLabel="The Urban Plate Interior"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <span className="font-label text-label-md text-secondary uppercase">Our Story</span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
            A Place Where Food Meets Passion
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            At The Urban Plate, every plate begins at dawn with locally harvested produce, single-origin espresso beans, and hand-milled flours. Our kitchen brings together contemporary café warmth and refined evening dining in a sunlit space designed for unhurried conversation.
          </p>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Whether you are stopping by for a morning matcha, sharing wood-fired sourdough pizza with friends, or celebrating an evening milestone, our hospitality team welcomes you to slow down and savour every course.
          </p>

          <div className="grid grid-cols-3 gap-gutter-md pt-gutter-md border-t border-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-primary tabular-nums">100%</span>
              <span className="font-body text-body-sm text-on-surface-variant">Fresh Daily Produce</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-primary tabular-nums">48 hr</span>
              <span className="font-body text-body-sm text-on-surface-variant">Sourdough Ferment</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-primary tabular-nums">10+</span>
              <span className="font-body text-body-sm text-on-surface-variant">Signature Plates</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
