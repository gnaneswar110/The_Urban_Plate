import { useState } from 'react';

export function ContactSection() {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleSocialClick = (channel: string) => {
    setSocialNotice(`${channel} link selected — this is a demonstration preview.`);
  };

  return (
    <section id="contact" className="py-section lg:py-section-lg bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-secondary uppercase">Visit Us</span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
              Find The Urban Plate
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              All contact details below are fictional demonstration placeholders.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-start gap-gutter-md">
              <span
                className="material-symbols-outlined text-title-lg text-secondary mt-0.5 shrink-0"
                aria-hidden="true"
              >
                location_on
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-surface">Address (Demo Content)</span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Plot 42, Road No. 12, Banjara Hills, Hyderabad, Telangana 500034, India
                </span>
              </div>
            </div>

            <div className="flex items-start gap-gutter-md">
              <span
                className="material-symbols-outlined text-title-lg text-secondary mt-0.5 shrink-0"
                aria-hidden="true"
              >
                call
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-surface">Phone (Placeholder)</span>
                <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  +91 40 0000 0000
                </span>
              </div>
            </div>

            <div className="flex items-start gap-gutter-md">
              <span
                className="material-symbols-outlined text-title-lg text-secondary mt-0.5 shrink-0"
                aria-hidden="true"
              >
                mail
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-surface">Email (Sample)</span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  hello@theurbanplate.demo
                </span>
              </div>
            </div>

            <div className="flex items-start gap-gutter-md">
              <span
                className="material-symbols-outlined text-title-lg text-secondary mt-0.5 shrink-0"
                aria-hidden="true"
              >
                schedule
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-surface">
                  Opening Hours (Illustrative)
                </span>
                <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  Mon–Fri: 8:30 AM – 11:00 PM
                </span>
                <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  Sat–Sun: 8:00 AM – 11:30 PM
                </span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex flex-col gap-gutter-sm pt-gutter-sm">
            <div className="flex items-center gap-gutter-md">
              <button
                type="button"
                onClick={() => handleSocialClick('Instagram')}
                aria-label="Instagram (Demo Link)"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-low text-primary hover:bg-primary hover:text-on-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  photo_camera
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleSocialClick('Location Map')}
                aria-label="Share Location (Demo Link)"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-low text-primary hover:bg-primary hover:text-on-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  public
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleSocialClick('Direct Message')}
                aria-label="Message Us (Demo Link)"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-low text-primary hover:bg-primary hover:text-on-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat_bubble
                </span>
              </button>
            </div>
            {socialNotice && (
              <span role="status" className="font-body text-body-sm text-secondary">
                {socialNotice}
              </span>
            )}
          </div>
        </div>

        {/* Map Card */}
        <div className="lg:col-span-7">
          <div className="h-full min-h-[340px] rounded-xl border border-outline-variant bg-surface-container-low p-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-md">
            <div className="w-16 h-16 rounded-full bg-primary text-gold flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                map
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs max-w-sm">
              <span className="font-label text-label-sm text-secondary uppercase">
                Interactive Map Placeholder
              </span>
              <h3 className="font-headline text-headline-sm text-primary">Banjara Hills, Hyderabad</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Road No. 12 · Fictional Demo Location. Valet parking and courtyard seating available in this concept layout.
              </p>
            </div>
            <span className="font-label text-label-sm text-on-surface-variant bg-surface-container-lowest border border-outline-variant rounded-full px-gutter-md py-gutter-xs tabular-nums">
              17.4156° N, 78.4347° E (Demo Coordinates)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
