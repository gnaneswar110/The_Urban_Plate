import { GUEST_REVIEWS } from '../data/restaurantData';

export function ReviewsSection() {
  return (
    <section className="py-section lg:py-section-lg bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-secondary uppercase">Guest Impressions</span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
              What Guests Say
            </h2>
          </div>
          <span className="font-label text-label-sm text-on-surface-variant bg-surface-container-low border border-outline-variant rounded-full px-gutter-md py-gutter-xs self-start md:self-auto whitespace-nowrap">
            Sample Demonstration Reviews · Not Real Guest Feedback
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {GUEST_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between p-gutter-lg rounded-lg bg-surface-container-low border border-outline-variant gap-gutter-lg"
            >
              <div className="flex flex-col gap-gutter-md">
                <div
                  className="flex items-center gap-gutter-xs text-secondary"
                  aria-label={`${review.stars} out of 5 stars (sample)`}
                >
                  {Array.from({ length: review.stars }).map((_, idx) => (
                    <span
                      key={idx}
                      className="material-symbols-outlined material-symbol-filled text-title-md"
                      aria-hidden="true"
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="font-body text-body-md text-on-surface text-pretty">{review.quote}</p>
              </div>
              <footer className="flex items-center justify-between pt-gutter-md border-t border-outline-variant">
                <span className="font-title text-title-md text-primary">{review.author}</span>
                <span className="font-label text-label-sm text-on-surface-variant">{review.tag}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
