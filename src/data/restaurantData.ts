export type MenuCategoryId =
  | 'all'
  | 'starters'
  | 'main-course'
  | 'pizza-pasta'
  | 'desserts'
  | 'beverages';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
}

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategoryId, 'all'>;
  categoryLabel: string;
  name: string;
  priceInr: string;
  description: string;
  isVeg: boolean;
  imageUrl: string;
  imageAlt: string;
}

export interface SpecialOffer {
  id: string;
  schedule: string;
  title: string;
  description: string;
  priceInr: string;
  suggestedSlot: string;
}

export interface GalleryPhoto {
  id: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
}

export interface FeatureHighlight {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface GuestReview {
  id: string;
  quote: string;
  author: string;
  tag: string;
  stars: number;
}

export const IMAGES = {
  heroTable: '/src/assets/images/hero_urban_plate_1797489294097.jpg',
  aboutInterior: '/src/assets/images/interior_urban_plate_1797489294476.jpg',
  starterBurrata: '/src/assets/images/dish_heirloom_burrata_1797489294489.jpg',
  starterTikka: '/src/assets/images/dish_paneer_tikka_1797489599049.jpg',
  mainRisotto: '/src/assets/images/dish_truffle_risotto_1797489294672.jpg',
  mainSeaBass: '/src/assets/images/dish_sea_bass_1797489598690.jpg',
  pizzaMargherita: '/src/assets/images/dish_woodfired_margherita_1797489295590.jpg',
  pastaPesto: '/src/assets/images/dish_pesto_tagliatelle_1797489599174.jpg',
  dessertTiramisu: '/src/assets/images/cafe_tiramisu_matcha_1797489295216.jpg',
  dessertTart: '/src/assets/images/dish_caramel_tart_1797489600718.jpg',
  bevMatcha: '/src/assets/images/dish_matcha_latte_1797489599319.jpg',
  bevEspresso: '/src/assets/images/dish_cold_brew_tonic_1797489599794.jpg',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'all', label: 'All' },
  { id: 'starters', label: 'Starters' },
  { id: 'main-course', label: 'Main Course' },
  { id: 'pizza-pasta', label: 'Pizza & Pasta' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'beverages', label: 'Beverages' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'heirloom-burrata',
    category: 'starters',
    categoryLabel: 'Starters',
    name: 'Heirloom Tomato & Burrata',
    priceInr: '₹540',
    description:
      'Creamy artisanal burrata with sun-ripened heirloom tomatoes, cold-pressed basil oil, and charred sourdough.',
    isVeg: true,
    imageUrl: IMAGES.starterBurrata,
    imageAlt: 'Heirloom Tomato and Burrata salad with toasted sourdough',
  },
  {
    id: 'herb-paneer-tikka',
    category: 'starters',
    categoryLabel: 'Starters',
    name: 'Char-Grilled Herb Paneer Tikka',
    priceInr: '₹460',
    description:
      'Cottage cheese marinated in roasted cumin and garden coriander, served with vibrant mint chutney and pickled shallots.',
    isVeg: true,
    imageUrl: IMAGES.starterTikka,
    imageAlt: 'Char-Grilled Herb Paneer Tikka skewers with mint chutney',
  },
  {
    id: 'truffle-risotto',
    category: 'main-course',
    categoryLabel: 'Main Course',
    name: 'Wild Mushroom & Truffle Risotto',
    priceInr: '₹780',
    description:
      'Slow-simmered Arborio rice folded with roasted woodland mushrooms, aged parmesan, crispy sage, and truffle oil.',
    isVeg: true,
    imageUrl: IMAGES.mainRisotto,
    imageAlt: 'Wild Mushroom and Truffle Risotto with crispy sage',
  },
  {
    id: 'herb-sea-bass',
    category: 'main-course',
    categoryLabel: 'Main Course',
    name: 'Herb-Crusted Sea Bass',
    priceInr: '₹960',
    description:
      'Pan-seared fillet over charred asparagus and baby potatoes, finished with a delicate Kashmiri saffron velouté.',
    isVeg: false,
    imageUrl: IMAGES.mainSeaBass,
    imageAlt: 'Herb-Crusted Pan-Seared Sea Bass with saffron veloute',
  },
  {
    id: 'sourdough-margherita',
    category: 'pizza-pasta',
    categoryLabel: 'Pizza & Pasta',
    name: 'Wood-Fired Sourdough Margherita',
    priceInr: '₹620',
    description:
      '48-hour fermented crust topped with crushed San Marzano tomatoes, fior di latte mozzarella, and sweet garden basil.',
    isVeg: true,
    imageUrl: IMAGES.pizzaMargherita,
    imageAlt: 'Wood-Fired Sourdough Margherita pizza with fresh basil',
  },
  {
    id: 'pesto-tagliatelle',
    category: 'pizza-pasta',
    categoryLabel: 'Pizza & Pasta',
    name: 'Basil Pesto Tagliatelle',
    priceInr: '₹660',
    description:
      'Fresh egg tagliatelle tossed in toasted pine nut pesto, blistered cherry tomatoes, and shaved aged cheese.',
    isVeg: true,
    imageUrl: IMAGES.pastaPesto,
    imageAlt: 'Hand-Rolled Basil Pesto Tagliatelle with cherry tomatoes',
  },
  {
    id: 'espresso-tiramisu',
    category: 'desserts',
    categoryLabel: 'Desserts',
    name: 'Artisanal Espresso Tiramisu',
    priceInr: '₹420',
    description:
      'Mascarpone cream layered over house-baked savoiardi soaked in single-origin espresso and dusted with dark cocoa.',
    isVeg: true,
    imageUrl: IMAGES.dessertTiramisu,
    imageAlt: 'Artisanal Espresso Tiramisu in a crystal coupe',
  },
  {
    id: 'salted-caramel-tart',
    category: 'desserts',
    categoryLabel: 'Desserts',
    name: 'Salted Caramel Ganache Tart',
    priceInr: '₹450',
    description:
      '70% dark chocolate ganache over sea-salted caramel in a crisp cocoa shortcrust, garnished with fresh raspberries.',
    isVeg: true,
    imageUrl: IMAGES.dessertTart,
    imageAlt: 'Dark Chocolate and Salted Caramel Tart with fresh raspberries',
  },
  {
    id: 'matcha-latte',
    category: 'beverages',
    categoryLabel: 'Beverages',
    name: 'Iced Ceremonial Matcha Latte',
    priceInr: '₹320',
    description:
      'First-harvest stone-ground Uji matcha whisked to order and poured over chilled oat milk and crystal ice.',
    isVeg: true,
    imageUrl: IMAGES.bevMatcha,
    imageAlt: 'Iced Ceremonial Matcha Latte in a fluted glass',
  },
  {
    id: 'cold-brew-tonic',
    category: 'beverages',
    categoryLabel: 'Beverages',
    name: 'Spiced Cold Brew Tonic',
    priceInr: '₹290',
    description:
      '18-hour Chikmagalur cold brew layered over botanical tonic water with fresh Valencia orange peel and rosemary.',
    isVeg: true,
    imageUrl: IMAGES.bevEspresso,
    imageAlt: 'Spiced Cold Brew and Orange Tonic with rosemary',
  },
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'midday-tasting',
    schedule: 'Mon – Fri · 12 PM – 3 PM',
    title: "Chef's Midday Tasting",
    description:
      'Enjoy a seasonal starter, wood-fired flatbread or pasta, and an iced botanical beverage.',
    priceInr: '₹1,199',
    suggestedSlot: '13:00',
  },
  {
    id: 'weekend-cafe-pairing',
    schedule: 'Sat – Sun · 9 AM – 12 PM',
    title: 'Weekend Café Pairing',
    description:
      'Pair any ceremonial matcha or single-origin espresso with our warm salted caramel ganache tart.',
    priceInr: '₹549',
    suggestedSlot: '09:30',
  },
  {
    id: 'candlelight-supper',
    schedule: 'Evenings · 7 PM Onwards',
    title: 'Candlelight Supper for Two',
    description:
      'A shared burrata starter, two signature main courses, and our artisanal espresso tiramisu.',
    priceInr: '₹2,499',
    suggestedSlot: '19:30',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    caption: 'Evening tasting spread & wood-fired kitchen',
    imageUrl: IMAGES.heroTable,
    imageAlt: 'Candlelit dinner spread with burrata, sourdough, and brass cutlery',
  },
  {
    id: 'gal-2',
    caption: 'Forest green velvet banquettes & brass lighting',
    imageUrl: IMAGES.aboutInterior,
    imageAlt: 'Sunlit dining room with forest green velvet banquettes and olive trees',
  },
  {
    id: 'gal-3',
    caption: 'Heirloom tomato & creamy burrata',
    imageUrl: IMAGES.starterBurrata,
    imageAlt: 'Heirloom tomato and creamy burrata with basil oil and sourdough',
  },
  {
    id: 'gal-4',
    caption: 'Char-grilled herb paneer tikka',
    imageUrl: IMAGES.starterTikka,
    imageAlt: 'Char-grilled herb paneer tikka skewers with mint chutney',
  },
  {
    id: 'gal-5',
    caption: 'Wild mushroom & truffle risotto',
    imageUrl: IMAGES.mainRisotto,
    imageAlt: 'Wild mushroom and truffle risotto with crispy sage in stoneware bowl',
  },
  {
    id: 'gal-6',
    caption: 'Herb-crusted sea bass with saffron velouté',
    imageUrl: IMAGES.mainSeaBass,
    imageAlt: 'Pan-seared herb-crusted sea bass with charred asparagus and saffron velouté',
  },
  {
    id: 'gal-7',
    caption: 'Artisan wood-fired sourdough Margherita',
    imageUrl: IMAGES.pizzaMargherita,
    imageAlt: 'Wood-fired sourdough Margherita pizza fresh from the brick oven',
  },
  {
    id: 'gal-8',
    caption: 'Hand-rolled basil pesto tagliatelle',
    imageUrl: IMAGES.pastaPesto,
    imageAlt: 'Fresh egg tagliatelle tossed in basil pesto with cherry tomatoes',
  },
  {
    id: 'gal-9',
    caption: 'House espresso tiramisu bar',
    imageUrl: IMAGES.dessertTiramisu,
    imageAlt: 'Artisanal espresso tiramisu dusted with dark cocoa in crystal coupe',
  },
  {
    id: 'gal-10',
    caption: 'Salted caramel & dark chocolate tart',
    imageUrl: IMAGES.dessertTart,
    imageAlt: 'Dark chocolate and salted caramel ganache tart with fresh raspberries',
  },
  {
    id: 'gal-11',
    caption: 'Ceremonial Uji matcha bar',
    imageUrl: IMAGES.bevMatcha,
    imageAlt: 'Iced ceremonial Uji matcha latte in a fluted glass',
  },
  {
    id: 'gal-12',
    caption: 'Spiced cold brew & orange tonic',
    imageUrl: IMAGES.bevEspresso,
    imageAlt: 'Spiced cold brew coffee and botanical tonic with orange peel and rosemary',
  },
];

export const FEATURE_HIGHLIGHTS: FeatureHighlight[] = [
  {
    id: 'fresh-ingredients',
    icon: 'eco',
    title: 'Fresh Ingredients',
    description:
      'Locally sourced seasonal produce, cold-pressed oils, and hand-picked herbs delivered every morning.',
  },
  {
    id: 'delicious-food',
    icon: 'restaurant',
    title: 'Delicious Food',
    description:
      'Balanced menus blending artisanal wood-fired baking, comforting pastas, and vibrant plated mains.',
  },
  {
    id: 'friendly-service',
    icon: 'room_service',
    title: 'Friendly Service',
    description:
      'Attentive, knowledgeable hosts who make every coffee stop or celebratory dinner feel effortless.',
  },
  {
    id: 'comfortable-ambience',
    icon: 'chair',
    title: 'Comfortable Ambience',
    description:
      'Warm cream plaster, forest green velvet banquettes, and soft acoustic warmth for relaxed conversation.',
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'rev-ananya',
    quote:
      '“The sourdough Margherita and wild mushroom risotto were both remarkable. Calm lighting, thoughtful service, and a lovely courtyard feel.”',
    author: 'Ananya Rao',
    tag: 'Demo Review',
    stars: 5,
  },
  {
    id: 'rev-kabir',
    quote:
      '“My favourite spot for a quiet morning cold brew tonic and breakfast. Everything tastes freshly made without feeling rushed.”',
    author: 'Kabir Mehta',
    tag: 'Demo Review',
    stars: 5,
  },
  {
    id: 'rev-meera',
    quote:
      '“We celebrated a family anniversary here. The herb-crusted sea bass and espresso tiramisu made the evening unforgettable.”',
    author: 'Meera Krishnan',
    tag: 'Demo Review',
    stars: 5,
  },
];
