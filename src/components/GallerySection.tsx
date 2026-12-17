import { useEffect, useRef, useState } from 'react';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/restaurantData';
import { SafeImage } from './SafeImage';

export function GallerySection() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [atBottom, setAtBottom] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  const handleScroll = () => {
    const el = viewportRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    setAtBottom(maxScroll > 0 && el.scrollTop >= maxScroll * 0.5);
  };

  const slideBy = (direction: -1 | 1) => {
    const el = viewportRef.current;
    if (!el) return;
    el.scrollBy({ top: direction * el.clientHeight * 0.85, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPhoto(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPhoto]);

  return (
    <section id="gallery" className="py-section lg:py-section-lg bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-secondary uppercase">Visual Journal</span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
              A Taste of Our Experience
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Morning light at the espresso bar, wood-fired dishes from our kitchen, and intimate evening tables.
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm self-start md:self-auto">
            <span className="font-label text-label-sm text-on-surface-variant bg-surface-container-low border border-outline-variant rounded-full px-gutter-md py-gutter-xs tabular-nums whitespace-nowrap">
              {atBottom ? 'Rows 3–4 of 4 · 12 photos' : 'Rows 1–2 of 4 · 12 photos'}
            </span>
            <button
              type="button"
              aria-label="Slide gallery up"
              onClick={() => slideBy(-1)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-lowest text-primary hover:bg-primary hover:text-on-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold shrink-0"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                keyboard_arrow_up
              </span>
            </button>
            <button
              type="button"
              aria-label="Slide gallery down"
              onClick={() => slideBy(1)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-lowest text-primary hover:bg-primary hover:text-on-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold shrink-0"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                keyboard_arrow_down
              </span>
            </button>
          </div>
        </div>

        {/* 2-Row Scrollable Gallery Viewport */}
        <div
          ref={viewportRef}
          onScroll={handleScroll}
          tabIndex={0}
          aria-label="Sliding multi-row photo gallery showing two rows at a time"
          className="max-h-[680px] sm:max-h-[700px] lg:max-h-[720px] overflow-y-auto overscroll-y-auto scroll-smooth pr-gutter-sm rounded-xl border border-outline-variant bg-surface-container-low p-gutter-md md:p-gutter-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {GALLERY_PHOTOS.map((photo) => (
              <figure
                key={photo.id}
                className="group overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest"
              >
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  aria-label={`View larger photo: ${photo.caption}`}
                  className="block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-surface-container">
                    <SafeImage
                      src={photo.imageUrl}
                      alt={photo.imageAlt}
                      fallbackLabel={photo.caption}
                      className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="p-gutter-md font-body text-body-sm text-on-surface-variant">
                    {photo.caption}
                  </figcaption>
                </button>
              </figure>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Gallery Photos */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.caption}
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-primary/85 backdrop-blur-xs flex items-center justify-center p-gutter-lg"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full rounded-xl overflow-hidden bg-surface border border-outline-variant"
          >
            <div className="aspect-[4/3] bg-surface-container">
              <SafeImage
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.imageAlt}
                fallbackLabel={selectedPhoto.caption}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-gutter-lg flex items-center justify-between gap-gutter-md bg-surface-container-lowest border-t border-outline-variant">
              <span className="font-headline text-headline-sm text-primary">
                {selectedPhoto.caption}
              </span>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo preview"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-low text-on-surface hover:bg-primary hover:text-on-primary transition-colors"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
