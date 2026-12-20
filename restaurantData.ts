export type SpiceLevel = 'Mild' | 'Medium' | 'Balanced Heat';

export interface DishItem {
  id: string;
  name: string;
  category: 'Signature Curries' | 'Clay Oven' | 'Dum Biryani' | 'Vegetarian';
  dietary: 'Chef Signature' | 'Vegetarian' | 'Gluten-Free';
  price: number;
  shortDescription: string;
  fullDescription: string;
  spiceLevel: SpiceLevel;
  region: string;
  pairing: string;
  allergens: string;
  image: string;
  imageAlt: string;
}

export interface ExtendedMenuItem {
  name: string;
  description: string;
  price: number;
  note?: string;
}

export interface MenuCategory {
  title: string;
  subtitle: string;
  items: ExtendedMenuItem[];
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  span: 'large' | 'tall' | 'standard';
}

export const RESTAURANT_IMAGES = {
  heroIvory: '/src/assets/images/hero_ivory_feast_1797756721492.jpg',
  heroEvening: '/src/assets/images/hero_indian_feast_1797756128017.jpg',
  ambiance: '/src/assets/images/about_dining_ambiance_1797756127417.jpg',
  butterChicken: '/src/assets/images/dish_butter_chicken_1797756128131.jpg',
  lambBiryani: '/src/assets/images/dish_lamb_biryani_1797756126427.jpg',
  paneerTikka: '/src/assets/images/dish_paneer_tikka_1797756129580.jpg',
  malaiKofta: '/src/assets/images/dish_malai_kofta_1797756125739.jpg',
  galleryNaan: '/src/assets/images/gallery_tandoor_naan_1797758934887.jpg',
  galleryChai: '/src/assets/images/gallery_masala_chai_1797759243420.jpg',
  galleryDal: '/src/assets/images/gallery_dal_bukhara_1797758936670.jpg',
  galleryLassi: '/src/assets/images/gallery_mango_lassi_1797758936653.jpg',
  galleryKulfi: '/src/assets/images/gallery_rose_kulfi_1797758936142.jpg',
  galleryTable: '/src/assets/images/gallery_private_table_1797758937462.jpg',
  galleryPrawns: '/src/assets/images/gallery_malabar_prawns_1797759108775.jpg',
} as const;

export const formatINR = (amount: number) =>
  `₹${amount.toLocaleString('en-IN')}`;

export const FEATURED_DISHES: DishItem[] = [
  {
    id: 'old-delhi-butter-chicken',
    name: 'Old Delhi Butter Chicken',
    category: 'Signature Curries',
    dietary: 'Gluten-Free',
    price: 685,
    shortDescription:
      'Char-grilled chicken simmered slowly in heirloom tomato, roasted cashew, and kasuri fenugreek cream.',
    fullDescription:
      'Marinated overnight in strained yogurt, ginger, and Kashmiri chili before roasting over glowing charcoal in our clay tandoor. Finished in a velvety sauce of slow-reduced vine tomatoes, cultured butter, raw cashew emulsion, and toasted dried fenugreek leaves.',
    spiceLevel: 'Mild',
    region: 'Old Delhi',
    pairing: 'Charred Garlic Naan & Masala Nimbu Soda',
    allergens: 'Dairy, Tree Nuts (Cashews)',
    image: RESTAURANT_IMAGES.butterChicken,
    imageAlt:
      'Old Delhi Butter Chicken served in a hand-hammered copper bowl with garlic naan',
  },
  {
    id: 'royal-lamb-dum-biryani',
    name: 'Hyderabadi Lamb Biryani',
    category: 'Dum Biryani',
    dietary: 'Gluten-Free',
    price: 845,
    shortDescription:
      'Aged basmati layered with tender spiced lamb, saffron milk, golden shallots, and sealed in earthen clay.',
    fullDescription:
      'Bone-in pasture-raised lamb braised with black cardamom, mace, and fresh mint, then steamed gently beneath a pastry-sealed terracotta handi with two-year-aged basmati rice steeped in Kashmiri saffron. Opened tableside with chilled cucumber raita.',
    spiceLevel: 'Medium',
    region: 'Hyderabad',
    pairing: 'Burhani Cucumber Raita & Tamarind Cooler',
    allergens: 'Dairy, Tree Nuts (Almonds)',
    image: RESTAURANT_IMAGES.lambBiryani,
    imageAlt:
      'Royal Hyderabadi Lamb Dum Biryani presented in an earthen clay handi with brass raita bowl',
  },
  {
    id: 'tandoori-paneer-tikka',
    name: 'Charred Paneer Tikka',
    category: 'Clay Oven',
    dietary: 'Vegetarian',
    price: 540,
    shortDescription:
      'House-pressed cottage cheese skewered with heirloom peppers, smoky mustard glaze, and mint chutney.',
    fullDescription:
      'Pressed fresh each morning, cubed paneer is folded in hung curd, roasted gram flour, ajwain seed, and cold-pressed mustard oil. Blistered high in the tandoor alongside sweet peppers and pearl red onions, finished with ruby pomegranate and herb oil.',
    spiceLevel: 'Balanced Heat',
    region: 'Punjab',
    pairing: 'House Mint-Coriander Chutney & Cardamom Fizz',
    allergens: 'Dairy, Mustard',
    image: RESTAURANT_IMAGES.paneerTikka,
    imageAlt:
      'Charred Tandoori Paneer Tikka skewers plated with pomegranate seeds and mint chutney',
  },
  {
    id: 'saffron-malai-kofta',
    name: 'Saffron Malai Kofta',
    category: 'Vegetarian',
    dietary: 'Vegetarian',
    price: 620,
    shortDescription:
      'Delicate paneer and pistachio dumplings resting in a silky golden sauce of green cardamom and saffron.',
    fullDescription:
      'Inspired by royal Awadhi banquet kitchens, crisp golden dumplings crafted from fresh paneer, potato, and toasted pistachio hearts are bathed in a luminous emulsion of sweet onions, melon seeds, green cardamom, and crushed saffron threads.',
    spiceLevel: 'Mild',
    region: 'Lucknow',
    pairing: 'Flaky Saffron Paratha & Rose Lassi',
    allergens: 'Dairy, Tree Nuts (Pistachios, Cashews)',
    image: RESTAURANT_IMAGES.malaiKofta,
    imageAlt:
      'Saffron Malai Kofta in golden cashew gravy garnished with crushed pistachios and rose petals',
  },
];

export const EXTENDED_MENU: MenuCategory[] = [
  {
    title: 'Small Plates & Starters',
    subtitle: 'Designed for the center of the table',
    items: [
      {
        name: 'Crisp Kale & Chana Chaat',
        description: 'Spiced chickpeas, whipped cumin yogurt, date-tamarind glaze, pomegranate.',
        price: 395,
        note: 'Vegetarian',
      },
      {
        name: 'Malabar Pepper Prawns',
        description: 'Wild prawns seared with Tellicherry black pepper, curry leaf, shallots.',
        price: 720,
        note: 'Gluten-Free',
      },
      {
        name: 'Smoked Aubergine Galouti',
        description: 'Charcoal-scented eggplant medallions over mini saffron flatbreads.',
        price: 440,
        note: 'Vegetarian',
      },
    ],
  },
  {
    title: 'From the Clay Oven & Hearth',
    subtitle: 'Hand-stretched breads and slow-simmered accompaniments',
    items: [
      {
        name: 'Slow-Simmered Dal Bukhara',
        description: 'Whole black urad lentils cooked 24 hours over dying embers with white butter.',
        price: 525,
        note: 'Vegetarian · Gluten-Free',
      },
      {
        name: 'Wild Garlic & Thyme Naan',
        description: 'Blistered sourdough flatbread brushed with roasted garlic ghee and sea salt.',
        price: 145,
      },
      {
        name: 'Rose & Pistachio Kulfi',
        description: 'Traditional slow-reduced milk ice cream perfumed with rose water and saffron.',
        price: 320,
        note: 'Gluten-Free',
      },
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-tandoor-naan',
    title: 'Warm From the Tandoor',
    caption: 'Blistered garlic and coriander naan paired with saffron-infused melted ghee and sea salt.',
    image: RESTAURANT_IMAGES.galleryNaan,
    alt: 'Freshly baked garlic naan beside a hammered brass bowl of saffron ghee on sunlit travertine stone',
    span: 'large',
  },
  {
    id: 'gallery-masala-chai',
    title: 'Saffron Masala Chai',
    caption: 'Slow-brewed Assam tea infused with crushed green cardamom, ginger, cinnamon, and saffron.',
    image: RESTAURANT_IMAGES.galleryChai,
    alt: 'Steaming saffron masala chai poured from an antique brass kettle into a speckled ivory cup beside cardamom biscuits',
    span: 'tall',
  },
  {
    id: 'gallery-dal-bukhara',
    title: 'Slow-Simmered Dal Bukhara',
    caption: 'Whole black urad lentils simmered overnight over embers and finished with white butter.',
    image: RESTAURANT_IMAGES.galleryDal,
    alt: 'Slow-simmered Dal Bukhara in a hammered brass bowl topped with white butter and ginger',
    span: 'standard',
  },
  {
    id: 'gallery-mango-lassi',
    title: 'Saffron Mango Lassi',
    caption: 'Chilled Alphonso mango yogurt served in cut crystal with crushed pistachios and rose petals.',
    image: RESTAURANT_IMAGES.galleryLassi,
    alt: 'Two cut-crystal glasses of golden saffron mango lassi topped with pistachios and dried rose petals',
    span: 'standard',
  },
  {
    id: 'gallery-rose-kulfi',
    title: 'Rose & Pistachio Kulfi',
    caption: 'Slow-reduced milk kulfi drizzled with cardamom-saffron syrup and edible rose petals.',
    image: RESTAURANT_IMAGES.galleryKulfi,
    alt: 'Sliced rose and pistachio kulfi on handmade ivory stoneware garnished with crushed pistachios and honey',
    span: 'standard',
  },
  {
    id: 'gallery-private-table',
    title: 'Laid for Quiet Gatherings',
    caption: 'Ivory stoneware, oatmeal linen, antique gold flatware, and fresh jasmine at The Royal Rasoi.',
    image: RESTAURANT_IMAGES.galleryTable,
    alt: 'Sunlit dining table at The Royal Rasoi set with stoneware plates, brass carafe, gold cutlery, and jasmine',
    span: 'standard',
  },
  {
    id: 'gallery-malabar-prawns',
    title: 'Malabar Pepper Prawns',
    caption: 'Charred tiger prawns glazed with Tellicherry black pepper, crisp curry leaves, and fresh lime.',
    image: RESTAURANT_IMAGES.galleryPrawns,
    alt: 'Coastal Malabar Pepper Prawns served in an ivory stoneware bowl with lime wedge and antique gold spoon',
    span: 'standard',
  },
];

export const RESTAURANT_INFO = {
  name: 'The Royal Rasoi',
  address: '418 Botanical Row, Garden District',
  city: 'Bengaluru, KA 560001',
  phone: '+91 80 4123 5678',
  email: 'reservations@theroyalrasoi.in',
  hours: [
    { days: 'Tue – Thu', time: '12:00 PM – 10:30 PM' },
    { days: 'Fri – Sat', time: '12:00 PM – 11:30 PM' },
    { days: 'Sunday', time: '12:00 PM – 10:00 PM' },
    { days: 'Monday', time: 'Closed' },
  ],
};
