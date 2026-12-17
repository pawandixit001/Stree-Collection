export type CategoryId =
  | 'all'
  | 'blouses'
  | 'sarees'
  | 'kurtis'
  | 'suits'
  | 'lehengas';

export interface CategoryItem {
  id: 'sarees' | 'kurtis' | 'suits' | 'lehengas';
  name: string;
  startingPrice: string;
  image: string;
  alt: string;
  subtitle: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  price: number;
  mrp: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  image: string;
  alt: string;
  fabric: string;
  occasion: string;
  sizes: string[];
  defaultSize: string;
  description: string;
  care: string;
  isBestseller?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  neighbourhood: string;
  quote: string;
  purchasedItem: string;
}

export const WHATSAPP_NUMBER = '919315016134';
export const TEL_NUMBER = '+919315016134';
export const PLAIN_PHONE = '93150 16134';
export const DISPLAY_PHONE = '+91 93150 16134';
export const INSTAGRAM_HANDLE = '@streecollection721';
export const INSTAGRAM_URL = 'https://www.instagram.com/streecollection721/';
export const YOUTUBE_HANDLE = '@Streecollection721';
export const YOUTUBE_URL = 'https://www.youtube.com/@Streecollection721';

export const HERO_BANNER_IMAGE =
  '/src/assets/images/hero_indian_bride_saree_1796544623550.jpg';

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'sarees',
    name: 'Sarees',
    startingPrice: 'Starting at ₹999',
    subtitle: 'Kanchipuram, Bandhani, Georgette & Cotton',
    image: '/src/assets/images/blue_kanchipuram_saree_1796546609184.jpg',
    alt: 'Sarees Collection',
  },
  {
    id: 'kurtis',
    name: 'Kurtis',
    startingPrice: 'Starting at ₹699',
    subtitle: 'Chikankari, Anarkali, Denim & Co-ord Sets',
    image: '/src/assets/images/white_chikankari_kurti_1796546609982.jpg',
    alt: 'Kurtis Collection',
  },
  {
    id: 'suits',
    name: 'Suits & Salwar',
    startingPrice: 'Starting at ₹1,299',
    subtitle: 'Sharara, Organza, Muslin & Patiala Sets',
    image: '/src/assets/images/emerald_patiala_suit_1796546610434.jpg',
    alt: 'Suits Collection',
  },
  {
    id: 'lehengas',
    name: 'Lehengas',
    startingPrice: 'Starting at ₹6,999',
    subtitle: 'Hand-Zardozi Bridal & Sangeet',
    image: '/src/assets/images/zardozi_bridal_lehenga_1796544624553.jpg',
    alt: 'Lehengas Collection',
  },
];

export const PRODUCTS: ProductItem[] = [
  // ==========================================
  // 0A. READYMADE BLOUSES (@Streecollection721 Signature Collection - 4 Blouses)
  // ==========================================
  {
    id: 'wine-floral-zari-blouse',
    name: 'Wine Floral Zari Padded Blouse',
    category: 'blouses',
    categoryLabel: 'Readymade Blouses · @Streecollection721',
    price: 750,
    mrp: 1399,
    discountPercent: 46,
    rating: 4.9,
    reviewCount: 248,
    image: '/src/assets/images/wine_floral_blouse_1797520114451.jpg',
    alt: 'Wine purple floral zari embroidered padded readymade saree blouse',
    fabric: 'Padded Phantom Silk with Floral Zari Sweetheart Neckline',
    occasion: 'Saree Pairing, Festive Parties & Weddings',
    sizes: ['36 (Alterable to 40)', '38 (Alterable to 42)', '40 (Alterable to 44)'],
    defaultSize: '38 (Alterable to 42)',
    description:
      'Signature @Streecollection721 sale favourite: deep wine padded readymade blouse featuring golden-coral floral zari embroidery along the sweetheart neckline and sleeves.',
    care: 'Dry clean or gentle cold hand wash.',
    isBestseller: true,
  },
  {
    id: 'jacket-style-zari-blouse',
    name: 'Jacket Style Zari Readymade Blouse',
    category: 'blouses',
    categoryLabel: 'Readymade Blouses · @Streecollection721',
    price: 899,
    mrp: 1699,
    discountPercent: 47,
    rating: 4.9,
    reviewCount: 192,
    image: '/src/assets/images/jacket_zari_blouse_1797520114941.jpg',
    alt: 'Emerald green zari embroidered jacket-style readymade koti blouse',
    fabric: 'Heavy Embroidered Silk with Front-Open Koti Jacket Cut',
    occasion: 'Receptions, Sangeet & Winter Weddings',
    sizes: ['36 (Alterable to 40)', '38 (Alterable to 42)', '40 (Alterable to 44)'],
    defaultSize: '38 (Alterable to 42)',
    description:
      'Boutique-exclusive emerald green front-open koti jacket readymade blouse richly detailed with antique gold floral zari embroidery.',
    care: 'Dry clean only.',
    isBestseller: true,
  },
  {
    id: 'navratri-kodi-mirror-blouse',
    name: 'Navratri Kodi Mirror Blouse',
    category: 'blouses',
    categoryLabel: 'Readymade Blouses · @Streecollection721',
    price: 699,
    mrp: 1299,
    discountPercent: 46,
    rating: 4.8,
    reviewCount: 174,
    image: '/src/assets/images/navratri_kodi_blouse_1797520114257.jpg',
    alt: 'Yellow Kutchi mirror-work padded readymade blouse with cowrie shell border',
    fabric: 'Cotton-Silk with Original Kutchi Mirror Work & Cowrie Lace',
    occasion: 'Navratri, Garba, Haldi & Festive Sarees',
    sizes: ['34 (Alterable to 38)', '36 (Alterable to 40)', '38 (Alterable to 42)'],
    defaultSize: '36 (Alterable to 40)',
    description:
      'Vibrant marigold-yellow Kutchi mirror-work padded readymade blouse trimmed with hand-stitched white cowrie shell (kodi) tassels.',
    care: 'Gentle spot clean or dry clean.',
    isBestseller: true,
  },
  {
    id: 'crimson-zari-butti-blouse',
    name: 'Crimson Zari Butti Padded Blouse',
    category: 'blouses',
    categoryLabel: 'Readymade Blouses · @Streecollection721',
    price: 649,
    mrp: 1199,
    discountPercent: 46,
    rating: 4.8,
    reviewCount: 205,
    image: '/src/assets/images/crimson_butti_blouse_1797520118661.jpg',
    alt: 'Crimson red silk padded readymade blouse with gold zari butti and border sleeves',
    fabric: 'Silk Blend with All-Over Gold Zari Butti & Sleeve Borders',
    occasion: 'Karwa Chauth, Puja, Bridal & Everyday Saree Pairing',
    sizes: ['36 (Alterable to 40)', '38 (Alterable to 42)', '40 (Alterable to 44)'],
    defaultSize: '38 (Alterable to 42)',
    description:
      'Classic bridal crimson padded readymade blouse adorned with delicate gold zari butti motifs and ornate sleeve borders.',
    care: 'Dry clean or gentle cold hand wash.',
  },

  // ==========================================
  // 1. SAREES COLLECTION (8 Sarees)
  // ==========================================
  {
    id: 'kanchipuram-silk-saree',
    name: 'Kanchipuram Silk Saree',
    category: 'sarees',
    categoryLabel: 'Sarees',
    price: 3499,
    mrp: 6499,
    discountPercent: 46,
    rating: 4.9,
    reviewCount: 176,
    image: '/src/assets/images/blue_kanchipuram_saree_1796546609184.jpg',
    alt: 'Kanchipuram Silk Saree',
    fabric: 'Pure Mulberry Kanchipuram Silk Blend with Temple Zari',
    occasion: 'Weddings, Bridal Trousseau & Ceremonies',
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    defaultSize: 'Free Size (5.5m + 0.8m Blouse)',
    description:
      'Regal maroon and antique gold Kanchipuram silk drape woven with classic temple borders and a richly detailed pallu.',
    care: 'Dry clean only. Store folded in soft muslin cloth.',
    isBestseller: true,
  },
  {
    id: 'chiffon-printed-saree',
    name: 'Chiffon Printed Saree',
    category: 'sarees',
    categoryLabel: 'Sarees',
    price: 1299,
    mrp: 2399,
    discountPercent: 46,
    rating: 4.7,
    reviewCount: 94,
    image: '/src/assets/images/floral_organza_saree_1796544626662.jpg',
    alt: 'Chiffon Printed Saree',
    fabric: 'Featherlight Georgette-Chiffon with Botanical Floral Print',
    occasion: 'Day Outings, Brunches & Light Festivities',
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    defaultSize: 'Free Size (5.5m + 0.8m Blouse)',
    description:
      'Breezy ivory and blush floral printed chiffon saree finished with delicate gold-piped edging and matching blouse piece.',
    care: 'Gentle hand wash in cold water.',
  },
  {
    id: 'georgette-saree',
    name: 'Georgette Saree',
    category: 'sarees',
    categoryLabel: 'Sarees',
    price: 1499,
    mrp: 2799,
    discountPercent: 46,
    rating: 4.8,
    reviewCount: 118,
    image: '/src/assets/images/bandhani_silk_saree_1796545073826.jpg',
    alt: 'Georgette Saree',
    fabric: 'Fluid Viscose Georgette with Woven Zari Border',
    occasion: 'Evening Functions, Puja & Family Celebrations',
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    defaultSize: 'Free Size (5.5m + 0.8m Blouse)',
    description:
      'Gracefully falling crimson georgette saree accented with traditional antique gold motifs for effortless all-day draping.',
    care: 'Dry clean or gentle cold wash.',
  },
  {
    id: 'bandhani-saree',
    name: 'Bandhani Saree',
    category: 'sarees',
    categoryLabel: 'Sarees',
    price: 1999,
    mrp: 3699,
    discountPercent: 46,
    rating: 4.9,
    reviewCount: 132,
    image: '/src/assets/images/sequin_georgette_saree_1796545073702.jpg',
    alt: 'Bandhani Saree',
    fabric: 'Gajji Silk Blend with Authentic Bandhej Tie-Dye & Gota',
    occasion: 'Teej, Karwa Chauth, Haldi & Sangeet',
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    defaultSize: 'Free Size (5.5m + 0.8m Blouse)',
    description:
      'Vibrant rani pink Bandhani saree adorned with traditional tie-dye dot work, rich gold zari patti border, and tassel pallu.',
    care: 'Dry clean only.',
    isBestseller: true,
  },
  {
    id: 'net-saree',
    name: 'Net Saree',
    category: 'sarees',
    categoryLabel: 'Sarees',
    price: 2199,
    mrp: 3999,
    discountPercent: 45,
    rating: 4.6,
    reviewCount: 79,
    image: '/src/assets/images/hero_indian_bride_saree_1796544623550.jpg',
    alt: 'Net Saree',
    fabric: 'Embroidered Soft Butterfly Net with Satin Blouse',
    occasion: 'Cocktail Nights, Receptions & Engagements',
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    defaultSize: 'Free Size (5.5m + 0.8m Blouse)',
    description:
      'Sheer blush-ivory net saree highlighted with floral thread embroidery and scalloped gold borders.',
    care: 'Dry clean only. Steam on low setting.',
  },
  {
    id: 'cotton-saree',
    name: 'Cotton Saree',
    category: 'sarees',
    categoryLabel: 'Sarees',
    price: 999,
    mrp: 1899,
    discountPercent: 47,
    rating: 4.8,
    reviewCount: 164,
    image: '/src/assets/images/cotton_printed_saree_1796545074479.jpg',
    alt: 'Cotton Saree',
    fabric: 'Breathable Handloom Mul-Cotton with Bagru Block Print',
    occasion: 'Summer Wear, Office & Daily Elegance',
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    defaultSize: 'Free Size (5.5m + 0.8m Blouse)',
    description:
      'Earthy mustard and maroon handloom cotton saree crafted for Kanpur summers with crisp contrast temple borders.',
    care: 'Cold hand wash separately.',
    isBestseller: true,
  },
  {
    id: 'sequin-saree',
    name: 'Sequin Saree',
    category: 'sarees',
    categoryLabel: 'Sarees',
    price: 2999,
    mrp: 5499,
    discountPercent: 45,
    rating: 4.9,
    reviewCount: 105,
    image: '/src/assets/images/black_sequin_saree_1796546609738.jpg',
    alt: 'Sequin Saree',
    fabric: 'Shimmer Georgette with Hand-Sewn Sequin Border',
    occasion: 'Sangeet, Cocktail Parties & Receptions',
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    defaultSize: 'Free Size (5.5m + 0.8m Blouse)',
    description:
      'Deep emerald party saree edged with glistening tone-on-tone gold sequins and paired with a raw silk blouse piece.',
    care: 'Dry clean only.',
    isBestseller: true,
  },
  {
    id: 'half-and-half-saree',
    name: 'Half & Half Saree',
    category: 'sarees',
    categoryLabel: 'Sarees',
    price: 1799,
    mrp: 3299,
    discountPercent: 45,
    rating: 4.7,
    reviewCount: 88,
    image: '/src/assets/images/banarasi_silk_saree_1796544623847.jpg',
    alt: 'Half & Half Saree',
    fabric: 'Dual-Tone Silk Blend with Contrasting Zari Pallu',
    occasion: 'Festive Dinners, Weddings & Gifting',
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    defaultSize: 'Free Size (5.5m + 0.8m Blouse)',
    description:
      'Contemporary half-and-half drape combining rich maroon pleats with an ornate antique gold zari pallu.',
    care: 'Dry clean recommended.',
  },

  // ==========================================
  // 2. KURTIS COLLECTION (8 Kurtis)
  // ==========================================
  {
    id: 'cotton-kurti',
    name: 'Cotton Kurti',
    category: 'kurtis',
    categoryLabel: 'Kurtis',
    price: 699,
    mrp: 1299,
    discountPercent: 46,
    rating: 4.7,
    reviewCount: 186,
    image: '/src/assets/images/emerald_patiala_suit_1796546610434.jpg',
    alt: 'Cotton Kurti',
    fabric: '100% Combed Pure Cotton with Yoke Thread Detailing',
    occasion: 'Everyday Wear, College & Office',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultSize: 'M',
    description:
      'Crisp indigo cotton straight kurti featuring clean white threadwork along the mandarin collar and cuffs.',
    care: 'Machine wash cold or gentle hand wash.',
  },
  {
    id: 'anarkali-kurti',
    name: 'Anarkali Kurti',
    category: 'kurtis',
    categoryLabel: 'Kurtis',
    price: 1199,
    mrp: 2299,
    discountPercent: 48,
    rating: 4.8,
    reviewCount: 147,
    image: '/src/assets/images/festive_anarkali_kurti_1796545074259.jpg',
    alt: 'Anarkali Kurti',
    fabric: 'Flowy Chanderi-Rayon Blend with Zari Yoke & Flare',
    occasion: 'Festive Puja, Family Dinners & Celebrations',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultSize: 'M',
    description:
      'Graceful wine-maroon kalidar Anarkali kurti highlighted with intricate gold zari work on the yoke and hemline.',
    care: 'Gentle cold wash inside-out.',
    isBestseller: true,
  },
  {
    id: 'chikankari-kurti',
    name: 'Chikankari Kurti',
    category: 'kurtis',
    categoryLabel: 'Kurtis',
    price: 999,
    mrp: 1899,
    discountPercent: 47,
    rating: 4.9,
    reviewCount: 234,
    image: '/src/assets/images/white_chikankari_kurti_1796546609982.jpg',
    alt: 'Chikankari Kurti',
    fabric: 'Soft Mulmul Cotton with Authentic Awadhi Chikankari',
    occasion: 'Daily Wear, Work & Casual Gatherings',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultSize: 'M',
    description:
      'Hand-embroidered blush pink Lucknowi Chikankari kurti crafted by traditional artisans across the Kanpur–Lucknow belt.',
    care: 'Cold hand wash with mild detergent.',
    isBestseller: true,
  },
  {
    id: 'printed-kurti-set',
    name: 'Printed Kurti Set',
    category: 'kurtis',
    categoryLabel: 'Kurtis',
    price: 1299,
    mrp: 2499,
    discountPercent: 48,
    rating: 4.7,
    reviewCount: 112,
    image: '/src/assets/images/yellow_printed_kurti_1796546611334.jpg',
    alt: 'Printed Kurti Set',
    fabric: 'Pure Cambric Cotton Kurti with Matching Bottom & Dupatta',
    occasion: 'Day Functions, Kitty Parties & Travel',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultSize: 'L',
    description:
      'Vibrant coral-peach motif kurti set paired with coordinated flared bottoms and a lightweight printed dupatta.',
    care: 'Gentle hand wash cold.',
  },
  {
    id: 'georgette-kurti',
    name: 'Georgette Kurti',
    category: 'kurtis',
    categoryLabel: 'Kurtis',
    price: 899,
    mrp: 1699,
    discountPercent: 47,
    rating: 4.6,
    reviewCount: 91,
    image: '/src/assets/images/lavender_organza_suit_1796546610313.jpg',
    alt: 'Georgette Kurti',
    fabric: 'Lined Viscose Georgette with Subtle Gota Trim',
    occasion: 'Brunches, Office Parties & Light Festivities',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultSize: 'M',
    description:
      'Airy champagne-toned georgette kurti with breathable cotton inner lining and delicate neckline embroidery.',
    care: 'Cold hand wash or dry clean.',
  },
  {
    id: 'denim-kurti',
    name: 'Denim Kurti',
    category: 'kurtis',
    categoryLabel: 'Kurtis',
    price: 1099,
    mrp: 1999,
    discountPercent: 45,
    rating: 4.8,
    reviewCount: 103,
    image: '/src/assets/images/indigo_cotton_kurti_1796545074845.jpg',
    alt: 'Denim Kurti',
    fabric: 'Soft Chambray Cotton Denim with Contrast White Embroidery',
    occasion: 'Campus, Workwear & Smart Casuals',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultSize: 'M',
    description:
      'Modern button-down chambray denim kurti featuring side pockets and crisp white Aari-style neckline stitching.',
    care: 'Machine wash cold separately.',
  },
  {
    id: 'long-straight-kurti',
    name: 'Long Straight Kurti',
    category: 'kurtis',
    categoryLabel: 'Kurtis',
    price: 799,
    mrp: 1499,
    discountPercent: 47,
    rating: 4.7,
    reviewCount: 129,
    image: '/src/assets/images/lucknowi_chikankari_kurti_1796544624377.jpg',
    alt: 'Long Straight Kurti',
    fabric: 'Soft Rayon-Cotton Slub with Foil Border',
    occasion: 'Office, College & Everyday Styling',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultSize: 'L',
    description:
      'Flattering calf-length straight kurti in rich maroon with clean side slits and subtle gold border accents.',
    care: 'Gentle cold wash.',
  },
  {
    id: 'coord-set',
    name: 'Co-ord Set',
    category: 'kurtis',
    categoryLabel: 'Kurtis',
    price: 1499,
    mrp: 2799,
    discountPercent: 46,
    rating: 4.9,
    reviewCount: 141,
    image: '/src/assets/images/sharara_suit_set_1796545075268.jpg',
    alt: 'Co-ord Set',
    fabric: 'Breathable Linen-Cotton Co-ord Top & Wide Palazzo',
    occasion: 'Brunches, Vacations & Festive Hosting',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultSize: 'M',
    description:
      'Matching two-piece pastel rose embroidered tunic and relaxed palazzo set designed for effortless Kanpur styling.',
    care: 'Gentle hand wash cold.',
    isBestseller: true,
  },

  // ==========================================
  // 3. SUITS COLLECTION (8 Suits)
  // ==========================================
  {
    id: 'cotton-suit',
    name: 'Cotton Suit',
    category: 'suits',
    categoryLabel: 'Suits & Salwar',
    price: 1499,
    mrp: 2799,
    discountPercent: 46,
    rating: 4.7,
    reviewCount: 118,
    image: '/src/assets/images/yellow_printed_kurti_1796546611334.jpg',
    alt: 'Cotton Suit',
    fabric: 'Pure Mul-Cotton 3-Piece Stitched Suit with Cotton Dupatta',
    occasion: 'Daily Wear, Office & Summer Outings',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultSize: 'M',
    description:
      'Cool and breathable indigo cotton salwar suit set paired with crisp white straight pants and soft printed dupatta.',
    care: 'Gentle hand wash in cold water.',
  },
  {
    id: 'muslin-suit',
    name: 'Muslin Suit',
    category: 'suits',
    categoryLabel: 'Suits & Salwar',
    price: 1999,
    mrp: 3699,
    discountPercent: 46,
    rating: 4.8,
    reviewCount: 96,
    image: '/src/assets/images/chanderi_suit_set_1796544623742.jpg',
    alt: 'Muslin Suit',
    fabric: 'Silk-Finish Pure Muslin with Zari Piping & Organza Dupatta',
    occasion: 'Puja, Festive Visits & Daytime Weddings',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultSize: 'M',
    description:
      'Silky champagne muslin kurta and trouser set complemented by an embroidered organza dupatta with scalloped edges.',
    care: 'Dry clean or gentle cold wash.',
  },
  {
    id: 'organza-suit',
    name: 'Organza Suit',
    category: 'suits',
    categoryLabel: 'Suits & Salwar',
    price: 2499,
    mrp: 4599,
    discountPercent: 46,
    rating: 4.9,
    reviewCount: 109,
    image: '/src/assets/images/pakistani_organza_suit_1797519543779.jpg',
    alt: 'Sage ivory embroidered Pakistani style Organza Suit',
    fabric: 'Sheer Silk Organza with Crochet Lace & Scalloped Dupatta',
    occasion: 'Weddings, Mehendi & Festive Celebrations',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultSize: 'L',
    description:
      'Luminous sage-ivory embroidered organza suit set finished with crochet lace sleeves and a scalloped organza dupatta.',
    care: 'Dry clean only.',
    isBestseller: true,
  },
  {
    id: 'palazzo-suit',
    name: 'Palazzo Suit',
    category: 'suits',
    categoryLabel: 'Suits & Salwar',
    price: 1799,
    mrp: 3299,
    discountPercent: 45,
    rating: 4.7,
    reviewCount: 131,
    image: '/src/assets/images/naira_cut_suit_set_1797519542286.jpg',
    alt: 'Peacock teal embroidered readymade suit set with pants',
    fabric: 'Embroidered Fox Georgette Kurta with Straight Pants & Dupatta',
    occasion: 'Family Get-Togethers & Festive Evenings',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultSize: 'M',
    description:
      'Peacock teal embroidered Naira-inspired suit set paired with matching straight trousers and a zari-bordered dupatta.',
    care: 'Gentle cold hand wash.',
  },
  {
    id: 'sharara-set',
    name: 'Sharara Set',
    category: 'suits',
    categoryLabel: 'Suits & Salwar',
    price: 2999,
    mrp: 5499,
    discountPercent: 45,
    rating: 4.9,
    reviewCount: 158,
    image: '/src/assets/images/sharara_suit_set_1796545075268.jpg',
    alt: 'Sharara Set',
    fabric: 'Georgette & Silk Blend with Heavy Gota-Zari Flared Sharara',
    occasion: 'Haldi, Sangeet, Mehendi & Wedding Guests',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultSize: 'M',
    description:
      'Festive coral-peach short peplum kurti paired with richly embroidered flared sharara pants and bordered net dupatta.',
    care: 'Dry clean only.',
    isBestseller: true,
  },
  {
    id: 'patiala-suit',
    name: 'Patiala Suit',
    category: 'suits',
    categoryLabel: 'Suits & Salwar',
    price: 1299,
    mrp: 2399,
    discountPercent: 46,
    rating: 4.6,
    reviewCount: 114,
    image: '/src/assets/images/emerald_patiala_suit_1796546610434.jpg',
    alt: 'Patiala Suit',
    fabric: 'Soft Cotton Blend Kurta with Pleated Patiala Salwar',
    occasion: 'Festivals, Gurpurab & Everyday Ethnic Wear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultSize: 'L',
    description:
      'Classic North Indian Patiala salwar suit featuring comfortable deep pleats and contrast thread embroidery.',
    care: 'Gentle machine or hand wash.',
  },
  {
    id: 'chikankari-suit',
    name: 'Chikankari Suit',
    category: 'suits',
    categoryLabel: 'Suits & Salwar',
    price: 2199,
    mrp: 3999,
    discountPercent: 45,
    rating: 4.9,
    reviewCount: 162,
    image: '/src/assets/images/lucknowi_chikankari_kurti_1796544624377.jpg',
    alt: 'Chikankari Suit',
    fabric: 'Pure Georgette & Mulmul with Hand-Done Awadhi Chikankari',
    occasion: 'Day Weddings, Puja & Summer Celebrations',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultSize: 'M',
    description:
      'Signature three-piece Chikankari suit featuring delicate bakhiya and phanda stitch embroidery across kurta and dupatta.',
    care: 'Dry clean or cold hand wash.',
  },
  {
    id: 'party-wear-suit',
    name: 'Party Wear Suit',
    category: 'suits',
    categoryLabel: 'Suits & Salwar',
    price: 3499,
    mrp: 6499,
    discountPercent: 46,
    rating: 4.9,
    reviewCount: 144,
    image: '/src/assets/images/festive_anarkali_kurti_1796545074259.jpg',
    alt: 'Party Wear Suit',
    fabric: 'Pure Chanderi Silk Tissue with Hand-Zardozi Neckline',
    occasion: 'Receptions, Engagements & Evening Parties',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultSize: 'M',
    description:
      'Lustrous gold Chanderi tissue three-piece party suit with fine metallic embroidery and scalloped silk dupatta.',
    care: 'Dry clean only.',
    isBestseller: true,
  },

  // ==========================================
  // 4. BRIDAL LEHENGAS (4 Bridal & Festive Sets)
  // ==========================================
  {
    id: 'zardozi-bridal-lehenga',
    name: 'Zardozi Bridal Lehenga',
    category: 'lehengas',
    categoryLabel: 'Lehengas',
    price: 6999,
    mrp: 12999,
    discountPercent: 46,
    rating: 5.0,
    reviewCount: 64,
    image: '/src/assets/images/zardozi_bridal_lehenga_1796544624553.jpg',
    alt: 'Zardozi Bridal Lehenga',
    fabric: 'Raw Silk Skirt with Hand-Zardozi, Resham & Sequins',
    occasion: 'Bridal Trousseau, Sangeet & Wedding',
    sizes: ['Semi-Stitched (Up to 44" Waist)', 'Custom Fit (Kanpur Store)'],
    defaultSize: 'Semi-Stitched (Up to 44" Waist)',
    description:
      'Showstopping bridal lehenga set with a flared can-can skirt, embroidered choli piece, and twin sheer net & silk dupattas.',
    care: 'Professional dry clean only. Includes complimentary store alteration.',
    isBestseller: true,
  },
  {
    id: 'gota-patti-sangeet-lehenga',
    name: 'Gota Patti Sangeet Lehenga',
    category: 'lehengas',
    categoryLabel: 'Lehengas',
    price: 4999,
    mrp: 8999,
    discountPercent: 44,
    rating: 4.8,
    reviewCount: 72,
    image: '/src/assets/images/gota_patti_lehenga_1797519542799.jpg',
    alt: 'Gota Patti Sangeet Lehenga',
    fabric: 'Georgette & Silk Blend with Hand-Applied Gota Patti',
    occasion: 'Sangeet, Mehendi & Bridesmaid Celebrations',
    sizes: ['Semi-Stitched (Up to 44" Waist)', 'Custom Fit (Kanpur Store)'],
    defaultSize: 'Semi-Stitched (Up to 44" Waist)',
    description:
      'Marigold yellow and coral-pink flared festive lehenga enriched with shimmering antique gota work and a scalloped sheer net dupatta.',
    care: 'Dry clean only.',
  },
  {
    id: 'bandhej-festive-lehenga',
    name: 'Bandhej Festive Lehenga',
    category: 'lehengas',
    categoryLabel: 'Lehengas',
    price: 4499,
    mrp: 7999,
    discountPercent: 44,
    rating: 4.8,
    reviewCount: 58,
    image: '/src/assets/images/bandhej_festive_lehenga_1797519543788.jpg',
    alt: 'Bandhej Festive Lehenga',
    fabric: 'Gajji Silk Blend with Traditional Bandhani & Zari Border',
    occasion: 'Haldi, Garba, Teej & Wedding Ceremonies',
    sizes: ['Semi-Stitched (Up to 44" Waist)', 'Custom Fit (Kanpur Store)'],
    defaultSize: 'Semi-Stitched (Up to 44" Waist)',
    description:
      'Rani pink Bandhej lehenga choli accented with handcrafted tassel latkans and woven gold borders.',
    care: 'Dry clean only.',
  },
  {
    id: 'wine-velvet-bridal-lehenga',
    name: 'Wine Velvet Bridal Lehenga',
    category: 'lehengas',
    categoryLabel: 'Lehengas',
    price: 7499,
    mrp: 13999,
    discountPercent: 46,
    rating: 4.9,
    reviewCount: 81,
    image: '/src/assets/images/hero_indian_bride_saree_1796544623550.jpg',
    alt: 'Wine Velvet Bridal Lehenga',
    fabric: 'Plush Micro-Silk Velvet with Dabka & Kasab Embroidery',
    occasion: 'Winter Weddings, Reception & Bridal Trousseau',
    sizes: ['Semi-Stitched (Up to 44" Waist)', 'Custom Fit (Kanpur Store)'],
    defaultSize: 'Semi-Stitched (Up to 44" Waist)',
    description:
      'Deep wine-maroon bridal lehenga featuring rich antique gold zari motifs along the hem and matched velvet choli.',
    care: 'Professional dry clean only.',
    isBestseller: true,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'priya-gupta',
    name: 'Priya Gupta',
    neighbourhood: 'Swaroop Nagar',
    quote:
      "Bought my sister's wedding Kanchipuram saree here. The zari finish and draping are unmatched in Kanpur.",
    purchasedItem: 'Kanchipuram Silk Saree',
  },
  {
    id: 'neha-verma',
    name: 'Neha Verma',
    neighbourhood: 'Arya Nagar',
    quote:
      'Ordered two Muslin & Sharara suits over WhatsApp and got same-day COD in Arya Nagar. Looked even better in person.',
    purchasedItem: 'Sharara Set',
  },
  {
    id: 'ananya-mishra',
    name: 'Ananya Mishra',
    neighbourhood: 'Kakadeo',
    quote:
      'My go-to boutique for Chikankari and Anarkali kurtis. Their 7-day exchange policy made gifting effortless.',
    purchasedItem: 'Chikankari Kurti',
  },
];

export const KANPUR_LOCALITIES = [
  'Govind Nagar',
  'Arya Nagar',
  'Gumti No. 5',
  'Swaroop Nagar',
  'Kakadeo',
  'Civil Lines',
  'Tilak Nagar',
  'Kidwai Nagar',
  'Kalyanpur',
  'Other Kanpur Location',
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
