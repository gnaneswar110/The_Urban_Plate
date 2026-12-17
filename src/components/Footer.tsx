export function Footer() {
  return (
    <footer className="bg-primary text-on-primary border-t border-gold/30">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl py-section-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-9 h-9 rounded-full bg-gold text-on-gold flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                restaurant
              </span>
            </span>
            <span className="font-headline text-headline-sm text-on-primary">The Urban Plate</span>
          </div>
          <p className="font-body text-body-sm text-on-primary-container text-pretty">
            A modern restaurant and café celebrating seasonal ingredients, wood-fired craft, and warm hospitality.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-gold uppercase">Quick Links</span>
          <a href="#home" className="font-body text-body-sm text-on-primary-container hover:text-gold transition-colors">
            Home
          </a>
          <a href="#about" className="font-body text-body-sm text-on-primary-container hover:text-gold transition-colors">
            About Us
          </a>
          <a href="#menu" className="font-body text-body-sm text-on-primary-container hover:text-gold transition-colors">
            Our Menu
          </a>
          <a href="#gallery" className="font-body text-body-sm text-on-primary-container hover:text-gold transition-colors">
            Gallery
          </a>
          <a href="#reservations" className="font-body text-body-sm text-on-primary-container hover:text-gold transition-colors">
            Reservations
          </a>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-gold uppercase">Contact (Demo)</span>
          <span className="font-body text-body-sm text-on-primary-container">
            Plot 42, Road No. 12, Banjara Hills, Hyderabad
          </span>
          <span className="font-body text-body-sm text-on-primary-container tabular-nums">
            +91 40 0000 0000 (Placeholder)
          </span>
          <span className="font-body text-body-sm text-on-primary-container">hello@theurbanplate.demo</span>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-gold uppercase">Hours (Illustrative)</span>
          <span className="font-body text-body-sm text-on-primary-container tabular-nums">
            Mon–Fri: 8:30 AM – 11:00 PM
          </span>
          <span className="font-body text-body-sm text-on-primary-container tabular-nums">
            Sat–Sun: 8:00 AM – 11:30 PM
          </span>
        </div>
      </div>

      <div className="border-t border-on-primary-container/20">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <span className="font-body text-body-sm text-on-primary-container">
            © 2026 The Urban Plate. All rights reserved.
          </span>
          <span className="font-label text-label-sm text-on-primary-container">
            Fictional Restaurant Demonstration Website
          </span>
        </div>
      </div>
    </footer>
  );
}
