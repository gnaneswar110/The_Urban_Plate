import { useMemo, useState } from 'react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
} from '../data/restaurantData';
import { SafeImage } from './SafeImage';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [vegOnly, setVegOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesVeg = !vegOnly || item.isVeg;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        item.priceInr.toLowerCase().includes(query);

      return matchesCategory && matchesVeg && matchesSearch;
    });
  }, [activeCategory, vegOnly, searchQuery]);

  const handleResetFilters = () => {
    setActiveCategory('all');
    setVegOnly(false);
    setSearchQuery('');
  };

  return (
    <section id="menu" className="py-section lg:py-section-lg bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-secondary uppercase">Seasonal Selection</span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
              Explore Our Menu
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Crafted fresh to order. All dishes and prices below are illustrative demonstration items in Indian Rupees (₹).
            </p>
          </div>
          <span className="font-label text-label-sm text-on-surface-variant bg-surface-container-lowest border border-outline-variant rounded-full px-gutter-md py-gutter-xs self-start md:self-auto whitespace-nowrap">
            Illustrative Demo Menu · Prices in INR (₹)
          </span>
        </div>

        {/* Category & Dietary Filter Bar */}
        <div className="flex flex-col gap-gutter-md">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
            <div role="group" aria-label="Menu categories" className="flex flex-wrap items-center gap-gutter-sm">
              {MENU_CATEGORIES.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category.id)}
                    className={
                      isActive
                        ? 'inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold whitespace-nowrap shrink-0'
                        : 'inline-flex items-center justify-center rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold whitespace-nowrap shrink-0'
                    }
                  >
                    <span>{category.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                aria-pressed={vegOnly}
                onClick={() => setVegOnly((prev) => !prev)}
                className={
                  vegOnly
                    ? 'inline-flex items-center gap-gutter-xs rounded-full bg-success-container border border-success text-on-success-container px-gutter-md py-gutter-sm font-label text-label-md transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold whitespace-nowrap shrink-0'
                    : 'inline-flex items-center gap-gutter-xs rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface px-gutter-md py-gutter-sm font-label text-label-md transition-colors duration-state-change hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold whitespace-nowrap shrink-0'
                }
              >
                <span className="material-symbols-outlined text-title-md text-success" aria-hidden="true">
                  eco
                </span>
                <span>Veg Only</span>
              </button>

              <label className="relative flex items-center">
                <span className="sr-only">Search menu dishes</span>
                <span
                  className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3 pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dishes..."
                  className="w-48 rounded-full border border-outline-variant bg-surface-container-lowest pl-9 pr-gutter-md py-gutter-xs font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </label>

              <span className="font-label text-label-sm text-on-surface-variant tabular-nums shrink-0">
                Showing {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
              </span>
            </div>
          </div>
        </div>

        {/* Empty Filter State */}
        {filteredItems.length === 0 ? (
          <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <span className="material-symbols-outlined text-headline-lg text-secondary" aria-hidden="true">
              restaurant_menu
            </span>
            <p className="font-body text-body-md text-on-surface-variant">
              No dishes match your current filter selection.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg hover:bg-primary-container transition-colors whitespace-nowrap"
            >
              <span>Reset Filters</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col h-full overflow-hidden rounded-lg bg-surface-container-lowest border border-outline-variant transition-transform duration-card-hover ease-card-hover hover:-translate-y-1"
              >
                <div className="overflow-hidden aspect-[4/3] bg-surface-container">
                  <SafeImage
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    fallbackLabel={item.name}
                    className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col flex-1 p-gutter-lg gap-gutter-sm">
                  <span className="font-label text-label-sm text-secondary uppercase">
                    {item.categoryLabel}
                  </span>
                  <header className="flex items-baseline justify-between gap-gutter-md">
                    <h3 className="font-headline text-headline-sm text-on-surface">{item.name}</h3>
                    <span className="font-title text-title-md text-primary tabular-nums shrink-0">
                      {item.priceInr}
                    </span>
                  </header>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
