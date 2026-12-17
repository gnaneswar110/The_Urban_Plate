import { useEffect, useState, type FormEvent } from 'react';
import { IMAGES, type SpecialOffer } from '../data/restaurantData';
import { SafeImage } from './SafeImage';

interface ReservationSectionProps {
  selectedOffer: SpecialOffer | null;
}

interface FormFeedback {
  type: 'error' | 'success';
  message: string;
}

export function ReservationSection({ selectedOffer }: ReservationSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');
  const [feedback, setFeedback] = useState<FormFeedback | null>(null);

  useEffect(() => {
    if (!selectedOffer) return;
    setTime(selectedOffer.suggestedSlot);
    setNotes(`Enquiring about ${selectedOffer.title} (${selectedOffer.priceInr})`);
    setFeedback(null);
  }, [selectedOffer]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const digitsOnly = trimmedPhone.replace(/\D/g, '');

    if (
      !trimmedName ||
      !emailPattern.test(trimmedEmail) ||
      digitsOnly.length < 10 ||
      !guests ||
      !date ||
      !time
    ) {
      setFeedback({
        type: 'error',
        message:
          'Please complete all required fields with a valid email address and 10-digit phone number.',
      });
      return;
    }

    setFeedback({
      type: 'success',
      message: `Enquiry received for ${trimmedName} (${guests} ${
        guests === '1' ? 'guest' : 'guests'
      } on ${date} at ${time}). Note: This is a demonstration form — no live reservation has been confirmed by a backend.`,
    });

    setName('');
    setEmail('');
    setPhone('');
    setGuests('');
    setDate('');
    setTime('');
    setNotes('');
  };

  return (
    <section
      id="reservations"
      className="py-section lg:py-section-lg bg-surface-container-low border-y border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm">
          <span className="font-label text-label-md text-secondary uppercase">Table Enquiry</span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
            Reserve Your Table
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-xl text-pretty">
            Submit a reservation enquiry below. Because this is a static demonstration site, submissions validate locally and do not confirm a live table booking.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Dining Room Card */}
          <aside className="lg:col-span-4 rounded-xl overflow-hidden border border-outline-variant bg-surface-container-lowest">
            <div className="aspect-[4/3] overflow-hidden bg-surface-container">
              <SafeImage
                src={IMAGES.heroTable}
                alt="Candlelit evening table setting at The Urban Plate"
                fallbackLabel="Courtyard & Dining Room"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-gutter-lg flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-headline-sm text-primary">
                Courtyard &amp; Dining Room
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                Intimate candlelit tables indoors or shaded courtyard seating for brunch, coffee, and dinner.
              </p>
              <div className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between">
                <span className="font-label text-label-sm text-secondary uppercase">Dinner Service</span>
                <span className="font-label text-label-sm text-on-surface tabular-nums">
                  7:00 PM – 11:30 PM
                </span>
              </div>
            </div>
          </aside>

          {/* Enquiry Form */}
          <div className="lg:col-span-8">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
            >
              {feedback && (
                <div
                  role="alert"
                  className={
                    feedback.type === 'error'
                      ? 'rounded-md p-gutter-md font-body text-body-sm flex items-start gap-gutter-sm bg-error-container text-on-error-container'
                      : 'rounded-md p-gutter-md font-body text-body-sm flex items-start gap-gutter-sm bg-success-container text-on-success-container'
                  }
                >
                  <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                    {feedback.type === 'error' ? 'error' : 'check_circle'}
                  </span>
                  <span>{feedback.message}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-md text-on-surface">Customer Name *</span>
                  <input
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Aarav Sharma"
                    className="w-full rounded border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-md text-on-surface">Email Address *</span>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3 pointer-events-none"
                      aria-hidden="true"
                    >
                      mail
                    </span>
                    <input
                      name="email"
                      type="email"
                      required
                      inputMode="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="guest@example.com"
                      className="w-full rounded border border-outline-variant bg-surface-container-lowest pl-10 pr-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-md text-on-surface">Phone Number *</span>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3 pointer-events-none"
                      aria-hidden="true"
                    >
                      call
                    </span>
                    <input
                      name="phone"
                      type="tel"
                      required
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded border border-outline-variant bg-surface-container-lowest pl-10 pr-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-md text-on-surface">Number of Guests *</span>
                  <select
                    name="guests"
                    required
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="">Select party size</option>
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="6">6 Guests</option>
                    <option value="8+">8+ Guests</option>
                  </select>
                </label>

                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-md text-on-surface">Date *</span>
                  <input
                    name="date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-md text-on-surface">Preferred Time *</span>
                  <select
                    name="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="">Select dining slot</option>
                    <option value="09:30">09:30 AM (Café Breakfast)</option>
                    <option value="13:00">01:00 PM (Lunch)</option>
                    <option value="16:30">04:30 PM (Afternoon Coffee)</option>
                    <option value="19:30">07:30 PM (Dinner)</option>
                    <option value="21:00">09:00 PM (Late Dinner)</option>
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md text-on-surface">
                  Special Requests (Optional)
                </span>
                <textarea
                  name="notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Dietary preferences, high chair, or anniversary seating..."
                  className="w-full rounded border border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </label>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-sm">
                <span className="font-body text-body-sm text-on-surface-variant">
                  Enquiry only — confirmation depends on host availability.
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold active:scale-95 whitespace-nowrap shrink-0"
                >
                  <span>Request Reservation</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
