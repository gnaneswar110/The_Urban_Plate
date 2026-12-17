import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { OffersSection } from './components/OffersSection';
import { ReservationSection } from './components/ReservationSection';
import { ReviewsSection } from './components/ReviewsSection';
import type { SpecialOffer } from './data/restaurantData';

export default function App() {
  const [selectedOffer, setSelectedOffer] = useState<SpecialOffer | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <MenuSection />
        <OffersSection onSelectOffer={setSelectedOffer} />
        <GallerySection />
        <FeaturesSection />
        <ReviewsSection />
        <ReservationSection selectedOffer={selectedOffer} />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
