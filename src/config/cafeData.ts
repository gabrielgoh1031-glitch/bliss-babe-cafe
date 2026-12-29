import type { MenuCategory, MenuItem, ZoneMeta } from '../types/cafe';

/**
 * Single source of truth for Bliss Babe Cafe @ Palimbayan KL.
 * Replace image paths, prices, WhatsApp number, Maps link, logoUrl,
 * and reward promo code here when finalizing client assets.
 */
export const CAFE_CONFIG = {
  brand: {
    name: 'Bliss Babe Cafe',
    branch: '@ Palimbayan KL',
    tagline: "Malaysia's First Collagen Cafe",
    awardBadge: 'Malaysia Book of Records Certified',
    neonSlogan: 'Revitalize With Coffee, Shine Brighter With Collagen',
    /**
     * Swap this to '/images/bliss-babe-logo.png' once client supplies final logo artwork.
     * When null, the app renders the original smiling cat/fox SVG placeholder emblem.
     */
    logoUrl: null as string | null,
    logoSwapNote: 'SVG Placeholder Emblem — Swap brand.logoUrl in src/config/cafeData.ts',
  },

  location: {
    addressLine1: 'Middle Floor, Jalan Palimbayan',
    addressLine2: 'Kampung Palimbayan, 60000 Kuala Lumpur',
    areaNote: 'Tucked in the misty hills of TTDI / Jalan Palimbayan',
    /** Placeholder Google Maps link — replace with verified Place ID URL */
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Bliss+Babe+Cafe+Jalan+Palimbayan+Kampung+Palimbayan+Kuala+Lumpur',
    wazeHint: 'Search "Bliss Babe Cafe Palimbayan" (Free hillside parking available)',
  },

  hours: [
    { days: 'Tuesday – Friday', time: '11:00 AM – 8:00 PM' },
    { days: 'Weekends & Public Holidays', time: '9:00 AM – 9:00 PM' },
    { days: 'Monday', time: 'Closed (Check IG for PH)' },
  ],

  contact: {
    /** Replace with client's live WhatsApp number (Malaysia format without +) */
    whatsappNumber: '60123456789',
    whatsappMessage:
      'Hi Bliss Babe Cafe! I just completed The Forest Glow Quest online and would love to reserve a table at Palimbayan KL.',
    instagramHandle: '@blissbabecafe',
    instagramUrl: 'https://instagram.com/',
  },

  reward: {
    title: 'Forest Glow Quest Reward Card',
    voucherCode: 'GLOWBABE15', // Placeholder code — swap anytime
    offerHeadline: '15% Off Collagen Drink or Free Signature Topping',
    offerSubtext:
      'Show this stamped digital card to our barista at the terracotta counter. Valid for dine-in at Palimbayan KL. (Owner placeholder promo code)',
    totalStamps: 5,
  },

  media: {
    collagenCoffee: './images/collagen-coffee.jpg',
    smokehousePlatter: './images/smokehouse-platter.jpg',
    bigBreakfastWaffle: './images/big-breakfast-waffle.jpg',
    summerBingsu: './images/summer-bingsu.jpg',
  },
} as const;

export const getWhatsAppUrl = (customText?: string): string => {
  const message = encodeURIComponent(customText ?? CAFE_CONFIG.contact.whatsappMessage);
  return `https://wa.me/${CAFE_CONFIG.contact.whatsappNumber}?text=${message}`;
};

export const ZONES: ZoneMeta[] = [
  {
    id: 'zone-1',
    number: 1,
    shortTitle: 'Entry Steps',
    title: 'Hillside Road & Entry Staircase',
    subtitle: 'Iron railings, striped awning & Malaysia Book of Records welcome pillar.',
    elevationLabel: '142m ASL',
    starId: 1,
    starLabel: 'Welcome Bell Star',
  },
  {
    id: 'zone-2',
    number: 2,
    shortTitle: 'Smokehouse',
    title: 'Outdoor Smokehouse & Firewood Deck',
    subtitle: 'Slow-smoked 12-hour beef & lamb drifting across crushed gravel.',
    elevationLabel: '136m ASL',
    starId: 2,
    starLabel: 'Pitmaster Flame Star',
  },
  {
    id: 'zone-3',
    number: 3,
    shortTitle: 'Waterfall',
    title: 'Rock Waterfall, Wooden Bridge & Stream',
    subtitle: 'Cascading boulders, curved timber bridge & hidden fern sanctuary.',
    elevationLabel: '130m ASL',
    starId: 3,
    starLabel: 'Hidden Droplet Star',
  },
  {
    id: 'zone-4',
    number: 4,
    shortTitle: 'Coral Terrace',
    title: 'Coral-Pink Terrace & Flora Garden',
    subtitle: '180° lakefront scalloped umbrellas, floral garlands & Barista Glow Lab.',
    elevationLabel: '126m ASL',
    starId: 4,
    starLabel: 'Barista Glow Star',
  },
  {
    id: 'zone-5',
    number: 5,
    shortTitle: 'Lake & Zoo',
    title: 'The Campsite Lake & Fountain',
    subtitle: 'Milky-jade water jet, camp chairs, ducks, geese & shimmering koi.',
    elevationLabel: '120m ASL',
    starId: 5,
    starLabel: 'Lakeside Ripple Star',
  },
  {
    id: 'zone-6',
    number: 6,
    shortTitle: 'Counter Hub',
    title: 'Cafe Counter, Long Bar & Neon Wall',
    subtitle: 'Terracotta bar, pastry showcase, reward stamp card, menu & visit info.',
    elevationLabel: '124m ASL',
  },
];

export const MENU_CATEGORIES: { id: MenuCategory; label: string; shortLabel: string }[] = [
  { id: 'coffee', label: 'Signature Collagen Coffee & Drinks', shortLabel: 'Collagen Drinks' },
  { id: 'smokehouse', label: 'Smokehouse Mains', shortLabel: 'Smokehouse' },
  { id: 'breakfast', label: 'Big Breakfast & Waffle', shortLabel: 'Breakfast' },
  { id: 'desserts', label: 'Desserts & Summer Bingsu', shortLabel: 'Bingsu & Cakes' },
];

export const MENU_ITEMS: MenuItem[] = [
  // Collagen Coffee & Drinks
  {
    id: 'collagen-latte',
    category: 'coffee',
    name: 'Signature Collagen Cafe Latte',
    badge: 'Best Seller',
    price: 'RM 16.90', // placeholder
    description:
      'Velvety double-shot espresso infused with pure hydrolyzed collagen peptides. Served hot in our red ceramic cup or iced in our iconic red-and-blue checkered cup.',
    imageUrl: CAFE_CONFIG.media.collagenCoffee,
    highlightColor: '#D6333D',
    tags: ['Hot / Iced', 'Beauty Boost'],
  },
  {
    id: 'rose-collagen-tonic',
    category: 'coffee',
    name: 'Rose Lychee Collagen Fizz',
    badge: 'Refreshing',
    price: 'RM 18.90', // placeholder
    description:
      'Sparkling botanical tonic layered with blush rosewater, sweet lychee pulp, and a silky collagen mist — made for warm terrace afternoons.',
    imageUrl: CAFE_CONFIG.media.collagenCoffee,
    highlightColor: '#EE7B73',
    tags: ['Iced Only', 'Caffeine-Free'],
  },
  {
    id: 'bottled-collagen-brew',
    category: 'coffee',
    name: 'Chilled Bottled Collagen Brew',
    badge: 'Takeaway',
    price: 'RM 19.90', // placeholder
    description:
      'Grab-and-go house cold brew from the pastry chiller, balanced with subtle caramel notes and daily glow peptides.',
    imageUrl: CAFE_CONFIG.media.collagenCoffee,
    highlightColor: '#2F5D42',
    tags: ['Grab & Go', 'Low Sugar'],
  },

  // Smokehouse Mains
  {
    id: 'smoked-beef-12hr',
    category: 'smokehouse',
    name: 'Smoked Beef Brisket (12-Hour)',
    badge: 'Pitmaster Choice',
    price: 'RM 46.00', // placeholder
    description:
      'Slow-smoked over aromatic hardwood in our outdoor offset smoker until tender with a deep peppery bark. Served with charred corn and house BBQ glaze.',
    imageUrl: CAFE_CONFIG.media.smokehousePlatter,
    highlightColor: '#C66B4F',
    tags: ['12-hr Smoke', 'Pork-Free'],
  },
  {
    id: 'smoked-lamb',
    category: 'smokehouse',
    name: 'Forest Smokehouse Lamb Ribs',
    badge: 'Limited Daily',
    price: 'RM 52.00', // placeholder
    description:
      'Fall-off-the-bone spiced lamb ribs basted in rosemary garlic butter and smoky black pepper reduction. Best shared beside the lake.',
    imageUrl: CAFE_CONFIG.media.smokehousePlatter,
    highlightColor: '#7B5038',
    tags: ['Crowd Favorite', 'Sharing'],
  },
  {
    id: 'smokehouse-duo',
    category: 'smokehouse',
    name: 'Palimbayan Pitmaster Combo',
    badge: 'For 2',
    price: 'RM 88.00', // placeholder
    description:
      'A hearty rustic board combining sliced 12-hr smoked beef, herb-smoked lamb, pickled red onions, buttered sweet corn, and twin sauces.',
    imageUrl: CAFE_CONFIG.media.smokehousePlatter,
    highlightColor: '#1E2224',
    tags: ['Family Friendly', 'Board'],
  },

  // Big Breakfast & Waffle
  {
    id: 'sig-big-breakfast',
    category: 'breakfast',
    name: 'Signature Big Breakfast with Freshly Made Waffle',
    badge: 'All-Day Brunch',
    price: 'RM 32.90', // placeholder
    description:
      'Crisp golden Belgian waffle made to order, twin sunny-side-up eggs, grilled herb chicken sausages, sautéed button mushrooms, vine tomatoes, and wild greens.',
    imageUrl: CAFE_CONFIG.media.bigBreakfastWaffle,
    highlightColor: '#EE7B73',
    tags: ['Fresh Waffle', 'Weekend Hit'],
  },
  {
    id: 'french-galette',
    category: 'breakfast',
    name: 'Savory Garden French Galette',
    badge: 'Counter Bake',
    price: 'RM 26.90', // placeholder
    description:
      'Folded buckwheat-style pastry straight from our counter showcase with soft egg, melted cheese, roasted mushrooms, and fresh herbs.',
    imageUrl: CAFE_CONFIG.media.bigBreakfastWaffle,
    highlightColor: '#C66B4F',
    tags: ['Light Brunch', 'Artisan'],
  },

  // Desserts & Summer Bingsu
  {
    id: 'bingsu-purple-sweet',
    category: 'desserts',
    name: 'Summer Bingsu — Purple Sweet',
    badge: 'Instagram Hit',
    price: 'RM 24.90', // placeholder
    description:
      'Cloud-soft ube & purple sweet potato snow ice topped with chewy taro pearls, velvet cream cap, and fragrant purple yam drizzle.',
    imageUrl: CAFE_CONFIG.media.summerBingsu,
    highlightColor: '#8B5FA8',
    tags: ['Chilled', 'Shareable'],
  },
  {
    id: 'bingsu-mango-sensation',
    category: 'desserts',
    name: 'Summer Bingsu — Mango Sensation',
    badge: 'Tropical Classic',
    price: 'RM 24.90', // placeholder
    description:
      'Fluffy milky shaved ice piled high with ripe golden mango cubes, tangy-sweet mango coulis, whipped cream, and a side pour of condensed milk.',
    imageUrl: CAFE_CONFIG.media.summerBingsu,
    highlightColor: '#E59D2C',
    tags: ['Fresh Mango', 'Cooling'],
  },
  {
    id: 'patisserie-slice',
    category: 'desserts',
    name: 'Daily Pastry Case Cake Slice',
    badge: 'Ask Barista',
    price: 'RM 16.00', // placeholder
    description:
      'Rotating selection of artisanal cakes and delicate tarts showcased beside the terracotta counter — pair with a hot collagen latte.',
    imageUrl: CAFE_CONFIG.media.summerBingsu,
    highlightColor: '#F7C5C2',
    tags: ['Daily Bake'],
  },
];

export const STAMP_LABELS: Record<number, { title: string; zone: string }> = {
  1: { title: 'Welcome Bell', zone: 'Entry Steps' },
  2: { title: '12-Hr Pitmaster', zone: 'Smokehouse' },
  3: { title: 'Glow Droplet', zone: 'Waterfall Bridge' },
  4: { title: 'Barista Glow', zone: 'Coral Terrace' },
  5: { title: 'Lake Ripples', zone: 'Campsite Lake' },
};
