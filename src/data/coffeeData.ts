import type { ProductItem } from '../types.js';
import { BREW_RECIPES } from './brewRecipes.js';

export const LOCAL_PRODUCT_IMAGE_MAP: Record<string, string> = {
  'vietnamese-3in1-instant-coffee': '/images/product-3in1.jpg',
  'pure-vietnamese-instant-black-coffee': '/images/product-black.jpg',
  'coconut-coffee': '/images/product-coconut.jpg',
  'chocolate-coffee': '/images/product-hot-chocolate.jpg',
  'iced-mocha': '/images/product-chocolate-mocha.jpg',
  'vietnamese-coffee-discovery-pack': '/images/story-discovery.jpg',
};

export const PRODUCT_ITEMS: ProductItem[] = [
  // ==================== PLANNED REAL PRODUCT RANGE (ACTIVE: COMING SOON) ====================
  {
    id: 'vietnamese-3in1-instant-coffee',
    name: 'Vietnamese 3-in-1 Instant Coffee',
    vietnameseName: 'Cà Phê Hòa Tan 3 trong 1',
    tagline: 'Bold Vietnamese coffee balanced with creamy dairy richness and gentle sweetness in one convenient sachet.',
    description:
      'Designed around the classic Vietnamese milk coffee experience, our planned 3-in-1 Instant Coffee brings together instant Vietnamese coffee extract, creamy dairy whitener, and balanced sweetness in a single-serve sachet. Prepared to deliver a smooth, comforting cup in moments without requiring any brewing equipment.',
    category: 'instant-coffee',
    collectionType: 'originals',
    productFormatLabel: '3-in-1 Instant Coffee Premix',
    flavorAccent: 'espresso',
    basePriceINR: 0,
    imageUrl: '/images/product-3in1.jpg',
    badge: 'Coming soon',
    beanBlend: 'Vietnamese Instant Coffee Premix (Coffee, Creamer & Sugar)',
    tastingNotes: ['Caramelised Milk', 'Roasted Coffee', 'Smooth Cocoa'],
    originRegion: 'Vietnam',
    netQuantity: 'Under evaluation (target 10g sachet packs)',
    servingsInfo: '20 single-serve sachets planned per box',
    ingredientsNote:
      'Soluble coffee extract, non-dairy/dairy creamer, and sugar. Complete ingredient percentages, allergen declarations (milk derivatives), and FSSAI nutritional panel will be published on the confirmed launch label.',
    storageInstructions: 'Store in a cool, dry place away from direct sunlight and moisture. Use immediately after opening each sachet.',
    caffeineNote: 'Contains natural coffee caffeine.',
    prepInstructions: {
      mode: 'Hot or Iced Creamy Latte',
      waterSpec: '75 ml–150 ml hot water (80°C–85°C)',
      steps: [
        'Empty one Vietnamese 3-in-1 sachet into your favourite cup.',
        'For hot coffee: pour 150 ml hot water (80°C–85°C), stir well until dissolved, and enjoy.',
        'For Vietnamese iced style: dissolve one sachet in 75 ml hot water, stir completely, and pour over a glass filled with ice.',
      ],
      note: 'Do not use boiling water straight from a rolling kettle to keep the creamy aroma smooth.',
    },
    faqs: [
      {
        q: 'Does the 3-in-1 sachet require extra milk or sugar?',
        a: 'No. It is a complete 3-in-1 instant coffee premix containing coffee extract, creamer, and sugar balanced for a classic cup.',
      },
      {
        q: 'Can I make this iced?',
        a: 'Yes. Dissolve one sachet in half the quantity of hot water (approx. 75 ml), stir thoroughly, then add ice cubes for an iced Cà Phê Sữa Đá-style drink.',
      },
      {
        q: 'When will net pack weight and pricing be finalised?',
        a: 'Pack weights (evaluating 2g, 5g, and 10g formats) and launch pricing will be confirmed before sales open.',
      },
    ],
    shelfLife: '18 Months Shelf Stable',
    rating: 0,
    reviewsCount: 0,
    isActive: true,
    isInstant: true,
    availableSizes: [
      { size: 'Box of 20 Sachets', priceMultiplier: 1.0, sachets: 20 },
    ],
  },
  {
    id: 'pure-vietnamese-instant-black-coffee',
    name: 'Pure Vietnamese Instant Black Coffee',
    vietnameseName: 'Cà Phê Đen Hòa Tan Thuần Túy',
    tagline: 'Pure unsweetened Vietnamese coffee crystals for an intense, straightforward black coffee ritual.',
    description:
      'Formulated strictly for purists who prefer coffee without added creamer or sugar. Pure Vietnamese Instant Black Coffee dissolves cleanly in hot or cold water to offer a focused, aromatic black cup—or serves as a strong base for your own condensed milk, jaggery, or dairy pairing at home.',
    category: 'instant-coffee',
    collectionType: 'originals',
    productFormatLabel: 'Pure Instant Black Coffee (No Added Sugar / Creamer)',
    flavorAccent: 'espresso',
    basePriceINR: 0,
    imageUrl: '/images/product-black.jpg',
    badge: 'Coming soon',
    beanBlend: '100% Pure Vietnamese Instant Coffee Extract',
    tastingNotes: ['Dark Roast Cocoa', 'Toasted Nut', 'Clean Finish'],
    originRegion: 'Vietnam',
    netQuantity: 'Under evaluation (target 2g & 5g sachet packs)',
    servingsInfo: '20 single-serve sachets planned per box',
    ingredientsNote:
      '100% pure soluble Vietnamese coffee extract with zero added sugar, creamer, or flavourings. Final origin blend ratio and statutory label declarations will be confirmed at launch.',
    storageInstructions: 'Keep sachets sealed in a dry, airtight environment below 25°C away from humidity.',
    caffeineNote: 'Full-strength pure coffee extract.',
    prepInstructions: {
      mode: 'Hot Americano, Iced Black, or DIY Condensed Milk Style',
      waterSpec: '60 ml–180 ml hot or chilled water',
      steps: [
        'Pour one Pure Black sachet into a mug or glass.',
        'Add 150 ml–180 ml hot water for a clean black cup, or 60 ml warm water when building an iced Vietnamese milk coffee.',
        'Stir gently for 5 seconds until dissolved. Enjoy black or customise with condensed milk, fresh milk, or ice.',
      ],
      note: 'Because it contains no creamer or sugar, it pairs flexibly with hot milk, oat milk, or ice.',
    },
    faqs: [
      {
        q: 'How is Pure Black different from Vietnamese 3-in-1?',
        a: 'Pure Vietnamese Instant Black Coffee contains only pure coffee extract with zero added sugar or creamer, whereas 3-in-1 is a sweetened creamy coffee premix.',
      },
      {
        q: 'Can I make traditional condensed milk iced coffee with this?',
        a: 'Yes. Dissolve one sachet in 60 ml hot water, stir into 1–2 spoons of sweetened condensed milk, and pour over ice.',
      },
      {
        q: 'Does it dissolve in room-temperature or chilled water?',
        a: 'Yes, for best crema and aroma use warm/hot water first, or stir for 10–15 seconds in cool water before adding ice.',
      },
    ],
    shelfLife: '24 Months Shelf Stable',
    rating: 0,
    reviewsCount: 0,
    isActive: true,
    isInstant: true,
    availableSizes: [
      { size: 'Box of 20 Sachets', priceMultiplier: 1.0, sachets: 20 },
    ],
  },
  {
    id: 'coconut-coffee',
    name: 'Coconut Coffee',
    vietnameseName: 'Cà Phê Cốt Dừa',
    tagline: 'Roasted Vietnamese coffee layered with aromatic tropical coconut cream in an effortless instant sachet.',
    description:
      'Inspired by the beloved coastal café creation Cà Phê Cốt Dừa, our Coconut Coffee blends expressive Vietnamese coffee with silky coconut cream richness. Crafted for warm Indian afternoons and cosy evenings alike—delicious steamed hot or shaken over cracked ice.',
    category: 'flavoured-coffee',
    collectionType: 'signatures',
    productFormatLabel: 'Flavoured Instant Coffee Premix',
    flavorAccent: 'coconut',
    flavorType: 'Toasted Coconut',
    isFlavoured: true,
    isInstant: true,
    basePriceINR: 0,
    imageUrl: '/images/product-coconut.jpg',
    badge: 'Coming soon',
    beanBlend: 'Vietnamese Coffee Extract & Coconut Cream Premix',
    tastingNotes: ['Toasted Coconut', 'Creamy Vanilla', 'Roasted Coffee'],
    originRegion: 'Vietnam',
    netQuantity: 'Under evaluation (target 10g+ flavoured sachet packs)',
    servingsInfo: '20 single-serve sachets planned per box',
    ingredientsNote:
      'Instant coffee extract, coconut milk powder / creamer base, sugar, and permitted natural coconut flavouring. Complete ingredient and allergen specifications will be finalised at launch.',
    storageInstructions: 'Store unopened sachets in a cool, dry cabinet away from direct heat or moisture.',
    caffeineNote: 'Balanced coffee character with rich coconut creaminess.',
    prepInstructions: {
      mode: 'Hot Coconut Latte or Iced Coconut Café Blend',
      waterSpec: '70 ml warm water + ice (cold) OR 150 ml hot water',
      steps: [
        'Empty one Coconut Coffee sachet into a tall glass or heat-safe mug.',
        'For hot serving: stir into 150 ml hot water (80°C) until frothy and smooth.',
        'For signature coastal iced style: dissolve completely in 70 ml warm water, stir well, and pour generously over ice.',
      ],
      note: 'Stir briskly to bring out a delicate coconut cream micro-foam on top.',
    },
    faqs: [
      {
        q: 'Is the coconut flavour overwhelming?',
        a: 'No. Our formulation direction pairs toasted coconut cream with roasted Vietnamese coffee so neither note overpowers the other.',
      },
      {
        q: 'Should Coconut Coffee be served hot or cold?',
        a: 'Both work beautifully—served hot it tastes comforting and velvety; served chilled over ice it mirrors coastal Vietnamese café Cà Phê Cốt Dừa.',
      },
    ],
    shelfLife: '18 Months Shelf Stable',
    rating: 0,
    reviewsCount: 0,
    isActive: true,
    availableSizes: [
      { size: 'Box of 20 Sachets', priceMultiplier: 1.0, sachets: 20 },
    ],
  },
  {
    id: 'chocolate-coffee',
    name: 'Chocolate Coffee',
    vietnameseName: 'Cà Phê Socola',
    tagline: 'Velvety cocoa indulgence seamlessly paired with the natural depth of Vietnamese coffee.',
    description:
      'For moments when chocolate warmth meets structured roasted coffee. Our planned Chocolate Coffee premix pairs cocoa depth with Vietnamese instant coffee for an approachable, café-style mocha cup that bridges traditional filter coffee and dessert indulgence.',
    category: 'flavoured-coffee',
    collectionType: 'signatures',
    productFormatLabel: 'Flavoured Instant Coffee Premix',
    flavorAccent: 'chocolate',
    flavorType: 'Chocolate & Cacao',
    isFlavoured: true,
    isInstant: true,
    basePriceINR: 0,
    imageUrl: '/images/product-hot-chocolate.jpg',
    badge: 'Coming soon',
    beanBlend: 'Vietnamese Coffee Extract with Cocoa & Creamy Premix',
    tastingNotes: ['Dark Cocoa', 'Creamy Chocolate', 'Warm Coffee Finish'],
    originRegion: 'Vietnam',
    netQuantity: 'Under evaluation (sachet format confirmed at launch)',
    servingsInfo: 'Planned multi-sachet box',
    ingredientsNote:
      'Soluble coffee extract, cocoa powder, creamer, and sugar. Final allergens (such as dairy/soy) and exact weights will be verified on the final launch packaging.',
    storageInstructions: 'Keep in a cool, dry place below 25°C; protect from humidity.',
    caffeineNote: 'Gentle cocoa sweetness with satisfying coffee warmth.',
    prepInstructions: {
      mode: 'Hot Café Chocolate Coffee',
      waterSpec: '150 ml hot water or steamed milk (80°C)',
      steps: [
        'Pour one Chocolate Coffee sachet into a warm ceramic mug.',
        'Add 150 ml hot water—or hot milk for an even richer dessert-style cup.',
        'Whisk or stir gently until cocoa and coffee dissolve cleanly into a silky crema.',
      ],
      note: 'Top with a light pinch of grated dark chocolate for an evening treat.',
    },
    faqs: [
      {
        q: 'Does Chocolate Coffee taste more like hot chocolate or coffee?',
        a: 'It leads with real Vietnamese coffee character softened and rounded by rich cocoa—a balanced cup for chocolate-coffee fans.',
      },
      {
        q: 'Can I prepare it with warm milk instead of water?',
        a: 'Yes. Using warm milk instead of water creates an extra-velvety café-style mocha.',
      },
    ],
    shelfLife: '18 Months Shelf Stable',
    rating: 0,
    reviewsCount: 0,
    isActive: true,
    availableSizes: [
      { size: 'Box of 20 Sachets', priceMultiplier: 1.0, sachets: 20 },
    ],
  },
  {
    id: 'iced-mocha',
    name: 'Iced Mocha',
    vietnameseName: 'Cà Phê Mocha Đá',
    tagline: 'Specifically formulated to dissolve cleanly over ice for a crisp cocoa-espresso refreshment.',
    description:
      'Designed specifically for warm weather and cold coffee rituals, Iced Mocha balances crisp cocoa aromatics with structured Vietnamese coffee body. Engineered so flavours stay bright and full even as ice melts.',
    category: 'flavoured-coffee',
    collectionType: 'signatures',
    productFormatLabel: 'Iced Flavoured Instant Coffee Premix',
    flavorAccent: 'mocha',
    flavorType: 'Chocolate & Cacao',
    isFlavoured: true,
    isInstant: true,
    basePriceINR: 0,
    imageUrl: '/images/product-chocolate-mocha.jpg',
    badge: 'Coming soon',
    beanBlend: 'Vietnamese Coffee Extract with Chilled Cocoa Premix',
    tastingNotes: ['Chilled Cocoa', 'Clean Espresso', 'Light Cream'],
    originRegion: 'Vietnam',
    netQuantity: 'Under evaluation (single-serve sachet format)',
    servingsInfo: 'Planned multi-sachet box',
    ingredientsNote:
      'Cold-soluble coffee extract, cocoa solids, creamer, and sugar. Final pack specification and ingredient list will be published before launch.',
    storageInstructions: 'Store sealed sachets away from heat and moisture.',
    caffeineNote: 'Balanced iced refresher.',
    prepInstructions: {
      mode: 'Chilled Over Ice (Recommended Cold Preparation)',
      waterSpec: '60 ml warm or room-temp water + 100 ml cold water/milk + ice',
      steps: [
        'Empty one Iced Mocha sachet into a tall glass.',
        'Add 60 ml room-temperature or slightly warm water and stir thoroughly until no crystals remain.',
        'Fill the glass with ice cubes and top with 80–100 ml cold water or chilled milk, then stir and sip.',
      ],
      note: 'Designed specifically to hold full cocoa-coffee intensity when poured over ice.',
    },
    faqs: [
      {
        q: 'How is Iced Mocha different from Chocolate Coffee?',
        a: 'Iced Mocha is balanced for chilled preparation over ice, maintaining a crisp, lighter cocoa-coffee profile without feeling heavy when cold.',
      },
      {
        q: 'Do I need a blender or shaker?',
        a: 'No equipment needed—simply dissolve in a splash of water and pour over ice cubes.',
      },
    ],
    shelfLife: '18 Months Shelf Stable',
    rating: 0,
    reviewsCount: 0,
    isActive: true,
    availableSizes: [
      { size: 'Box of 20 Sachets', priceMultiplier: 1.0, sachets: 20 },
    ],
  },
  {
    id: 'vietnamese-coffee-discovery-pack',
    name: 'Vietnamese Coffee Discovery Pack',
    vietnameseName: 'Hộp Khám Phá Cà Phê Việt Nam',
    tagline: 'An assorted tasting box introducing our signature and original Vietnamese coffee creations—ideal for first-time tasters and gifting.',
    description:
      'Not sure which Vietnamese coffee style fits your morning best? Our planned Discovery Pack curates single-serve sachets across Vietnamese Originals and Signature Flavours in one clean box, tailored for home exploration, travel pouches, office pantries, and thoughtful gifting.',
    category: 'discovery',
    collectionType: 'discovery',
    productFormatLabel: 'Assorted Discovery & Gifting Box',
    flavorAccent: 'gold',
    isFlavoured: true,
    isInstant: true,
    basePriceINR: 0,
    imageUrl: '/images/story-discovery.jpg',
    badge: 'Coming soon',
    beanBlend: 'Assorted Vietnamese Originals & Signature Flavour Premixes',
    tastingNotes: ['Classic 3-in-1', 'Pure Black', 'Toasted Coconut', 'Dark Chocolate & Mocha'],
    originRegion: 'Vietnam',
    netQuantity: 'Assorted sachet count & box size confirmed at launch',
    servingsInfo: 'Curated multi-flavour tasting box',
    ingredientsNote:
      'Contains individual foil-sealed sachets matching our planned range. Full sachet breakdown, ingredients, and nutritional info per variant will be printed on the box at launch.',
    storageInstructions: 'Keep tasting box closed in a cool, dry place.',
    caffeineNote: 'Varies by individual sachet selection.',
    prepInstructions: {
      mode: 'Follow Individual Sachet Preparation Guide',
      waterSpec: '75 ml–180 ml hot or chilled water depending on selected sachet',
      steps: [
        'Pick your mood for the cup—classic milk coffee, pure black, toasted coconut, or mocha.',
        'Check whether the chosen sachet is tailored for hot comfort or poured over ice.',
        'Open, pour water at the recommended volume, stir cleanly, and compare your favourites.',
      ],
      note: 'Includes tasting guide inside the launch box.',
    },
    faqs: [
      {
        q: 'What flavours are planned inside the Discovery Pack?',
        a: 'It is planned as an assortment across our Vietnamese 3-in-1, Pure Black, Coconut Coffee, Chocolate Coffee, and Iced Mocha formats.',
      },
      {
        q: 'Will corporate and festive gifting orders be supported?',
        a: 'Yes. Office pantries and gifting packs can enquire ahead of launch via our Partner & Corporate inquiries desk.',
      },
    ],
    shelfLife: '18 Months Shelf Stable',
    rating: 0,
    reviewsCount: 0,
    isActive: true,
    availableSizes: [
      { size: 'Gift Bundle Box', priceMultiplier: 1.0 },
    ],
  },

  // ==================== PREVIOUS CATALOG (ARCHIVED / INACTIVE - RETAINED) ====================
  {
    id: 'saigon-artisan-dark-chocolate-cacao-powder',
    name: 'Saigon Artisan Chocolate & Dark Cacao Phin Powder',
    vietnameseName: 'Cà Phê Bột Cacao Socola Đậm Đà Sài Gòn',
    tagline: 'Vietnamese coffee co-roasted with dark cacao nibs',
    description: 'A classic pairing in Vietnamese coffee heritage. Roasted with dark chocolate liquor and raw cacao nibs.',
    category: 'flavoured-coffee',
    flavorType: 'Chocolate & Cacao',
    isFlavoured: true,
    basePriceINR: 410,
    imageUrl: '/images/product-hot-chocolate.jpg',
    badge: 'Archived Blend',
    roastLevel: 'French Butter Roast',
    beanBlend: 'Fine Robusta & Raw Cacao',
    caffeineScore: 4,
    tastingNotes: ['Dark Chocolate', 'Bittersweet Fudge', 'Roasted Cacao Nibs'],
    originRegion: 'Vietnam',
    shelfLife: '12 Months Freshness',
    rating: 0,
    reviewsCount: 0,
    isActive: false,
    availableSizes: [
      { size: '250g Valve Pouch', priceMultiplier: 1.0, weightGrams: 250 },
    ],
  },
  {
    id: 'saigon-dark-chocolate-mocha-instant-box',
    name: 'Saigon 3-in-1 Dark Chocolate Mocha Instant Sachets',
    vietnameseName: 'Cà Phê Hòa Tan Mocha Socola 3in1',
    tagline: 'Instant Vietnamese dark chocolate mocha crystals',
    description: 'Instant format micro-ground crystals blended with dark chocolate powder and creamy condensed milk.',
    category: 'flavoured-coffee',
    flavorType: 'Chocolate & Cacao',
    isFlavoured: true,
    isInstant: true,
    basePriceINR: 360,
    imageUrl: '/images/product-chocolate-mocha.jpg',
    badge: 'Archived Blend',
    roastLevel: 'Dark',
    caffeineScore: 4,
    tastingNotes: ['Dark Chocolate', 'Creamy Milk', 'Velvety Finish'],
    originRegion: 'Vietnam',
    shelfLife: '18 Months Shelf Stable',
    rating: 0,
    reviewsCount: 0,
    isActive: false,
    availableSizes: [
      { size: 'Box of 20 Sachets', priceMultiplier: 1.0, sachets: 20 },
    ],
  },
  {
    id: 'hanoi-egg-coffee-heritage-ground-powder',
    name: 'Hà Nội Heritage Egg Custard Coffee Powder',
    vietnameseName: 'Cà Phê Bột Rang Đặc Biệt Cà Phê Trứng Hà Nội',
    tagline: 'Dark roast master blend crafted for whipped egg sabayon',
    description: 'Formulated following the traditional Hanoi recipe to produce a dense foundation that anchors whipped custard.',
    category: 'flavoured-coffee',
    flavorType: 'Egg Custard',
    isFlavoured: true,
    basePriceINR: 390,
    imageUrl: '/images/hanoi-egg-coffee.jpg',
    badge: 'Archived Blend',
    roastLevel: 'Dark',
    caffeineScore: 4,
    tastingNotes: ['Charred Caramel', 'Dark Cocoa', 'Toasted Chicory'],
    originRegion: 'Vietnam',
    shelfLife: '12 Months Freshness',
    rating: 0,
    reviewsCount: 0,
    isActive: false,
    availableSizes: [
      { size: '250g Valve Pouch', priceMultiplier: 1.0, weightGrams: 250 },
    ],
  },
  {
    id: 'hanoi-egg-custard-instant-latte',
    name: 'Hà Nội Golden Egg Sabayon Instant Dessert Latte',
    vietnameseName: 'Cà Phê Trứng Hòa Tan Hoàng Kim Hà Nội',
    tagline: 'Velvety sabayon egg custard cream with dark Vietnamese coffee',
    description: 'Powdered egg sabayon formulation made with pasteurized egg yolks, sweet dairy cream, and coffee.',
    category: 'flavoured-coffee',
    flavorType: 'Egg Custard',
    isFlavoured: true,
    isInstant: true,
    basePriceINR: 390,
    imageUrl: '/images/hanoi-egg-coffee.jpg',
    badge: 'Archived Blend',
    roastLevel: 'Medium-Dark',
    caffeineScore: 3,
    tastingNotes: ['Custard Sabayon', 'Velvety Foam', 'Vanilla'],
    originRegion: 'Vietnam',
    shelfLife: '18 Months Shelf Stable',
    rating: 0,
    reviewsCount: 0,
    isActive: false,
    availableSizes: [
      { size: 'Box of 20 Sachets', priceMultiplier: 1.0, sachets: 20 },
    ],
  },
  {
    id: 'danang-toasted-coconut-coffee-powder',
    name: 'Toasted Coconut Coffee Powder',
    vietnameseName: 'Cà Phê Bột Cốt Dừa Nướng',
    tagline: 'Roasted with coconut flakes & bourbon vanilla',
    description: 'Inspired by Vietnamese coastal cafes, roasted with coconut flakes and vanilla.',
    category: 'flavoured-coffee',
    flavorType: 'Toasted Coconut',
    isFlavoured: true,
    basePriceINR: 425,
    imageUrl: '/images/product-coconut.jpg',
    badge: 'Archived Blend',
    roastLevel: 'Medium',
    caffeineScore: 3,
    tastingNotes: ['Toasted Coconut', 'Caramelized Sugar', 'Smooth Finish'],
    originRegion: 'Vietnam',
    shelfLife: '12 Months Freshness',
    rating: 0,
    reviewsCount: 0,
    isActive: false,
    availableSizes: [
      { size: '250g Valve Pouch', priceMultiplier: 1.0, weightGrams: 250 },
    ],
  },
  {
    id: 'danang-coconut-instant-latte',
    name: 'Toasted Coconut Cream Instant Latte',
    vietnameseName: 'Cà Phê Cốt Dừa Hòa Tan',
    tagline: 'Roasted coconut cream infused with smooth coffee',
    description: 'Made with coconut milk and aromatic coffee crystals.',
    category: 'flavoured-coffee',
    flavorType: 'Toasted Coconut',
    isFlavoured: true,
    isInstant: true,
    basePriceINR: 365,
    imageUrl: '/images/product-coconut.jpg',
    badge: 'Archived Blend',
    roastLevel: 'Medium',
    caffeineScore: 3,
    tastingNotes: ['Creamy Coconut', 'Silky Sweetness'],
    originRegion: 'Vietnam',
    shelfLife: '18 Months Shelf Stable',
    rating: 0,
    reviewsCount: 0,
    isActive: false,
    availableSizes: [
      { size: 'Box of 20 Sachets', priceMultiplier: 1.0, sachets: 20 },
    ],
  },
  {
    id: 'hue-sea-salted-caramel-phin-powder',
    name: 'Sea Salt & Caramel Phin Powder',
    vietnameseName: 'Cà Phê Muối Cố Đô',
    tagline: 'Vietnamese sea salt paired with dark coffee',
    description: 'Traditional Hue sea salt recipe softening coffee bitterness into velvet chocolate notes.',
    category: 'flavoured-coffee',
    flavorType: 'Sea Salt Caramel',
    isFlavoured: true,
    basePriceINR: 415,
    imageUrl: '/images/hue-salted-coffee.jpg',
    badge: 'Archived Blend',
    roastLevel: 'Medium-Dark',
    caffeineScore: 4,
    tastingNotes: ['Salted Butterscotch', 'Dark Chocolate'],
    originRegion: 'Vietnam',
    shelfLife: '12 Months Freshness',
    rating: 0,
    reviewsCount: 0,
    isActive: false,
    availableSizes: [
      { size: '250g Valve Pouch', priceMultiplier: 1.0, weightGrams: 250 },
    ],
  },
  {
    id: 'hue-sea-salted-instant-caramel',
    name: 'Sea Salt Caramel Instant Latte',
    vietnameseName: 'Cà Phê Muối Hòa Tan',
    tagline: 'Salted cream coffee in instant sachets',
    description: 'Sea salt coffee crystals that dissolve smoothly into a creamy caramel cup.',
    category: 'flavoured-coffee',
    flavorType: 'Sea Salt Caramel',
    isFlavoured: true,
    isInstant: true,
    basePriceINR: 375,
    imageUrl: '/images/hue-salted-coffee.jpg',
    badge: 'Archived Blend',
    roastLevel: 'Medium-Dark',
    caffeineScore: 3,
    tastingNotes: ['Salted Cream', 'Caramel Candy'],
    originRegion: 'Vietnam',
    shelfLife: '18 Months Shelf Stable',
    rating: 0,
    reviewsCount: 0,
    isActive: false,
    availableSizes: [
      { size: 'Box of 20 Sachets', priceMultiplier: 1.0, sachets: 20 },
    ],
  },
  {
    id: 'mekong-ri6-durian-specialty-coffee',
    name: 'Durian Specialty Coffee',
    vietnameseName: 'Cà Phê Sầu Riêng Đặc Sản',
    tagline: 'Exotic durian fruit aroma blended with coffee crystals',
    description: 'Vietnamese delicacy pairing rich durian fruit essence with coffee.',
    category: 'flavoured-coffee',
    flavorType: 'Mekong Durian',
    isFlavoured: true,
    isInstant: true,
    basePriceINR: 440,
    imageUrl: '/images/product-coconut.jpg',
    badge: 'Archived Blend',
    roastLevel: 'Medium',
    caffeineScore: 3,
    tastingNotes: ['Sweet Durian', 'Rich Custard Cream'],
    originRegion: 'Vietnam',
    shelfLife: '18 Months Shelf Stable',
    rating: 0,
    reviewsCount: 0,
    isActive: false,
    availableSizes: [
      { size: 'Box of 20 Sachets', priceMultiplier: 1.0, sachets: 20 },
    ],
  },
  {
    id: 'hanoi-cinnamon-star-anise-spiced-powder',
    name: 'Spiced Cinnamon & Star Anise Coffee Powder',
    vietnameseName: 'Cà Phê Quế Hồi Đặc Biệt',
    tagline: 'Cassia cinnamon and autumn spices co-roasted with coffee',
    description: 'Warming spices gently roasted with dark coffee.',
    category: 'flavoured-coffee',
    flavorType: 'Spiced Cinnamon',
    isFlavoured: true,
    basePriceINR: 395,
    imageUrl: '/images/product-chocolate-mocha.jpg',
    badge: 'Archived Blend',
    roastLevel: 'Medium-Dark',
    caffeineScore: 4,
    tastingNotes: ['Sweet Cassia', 'Star Anise', 'Warm Clove'],
    originRegion: 'Vietnam',
    shelfLife: '12 Months Freshness',
    rating: 0,
    reviewsCount: 0,
    isActive: false,
    availableSizes: [
      { size: '250g Valve Pouch', priceMultiplier: 1.0, weightGrams: 250 },
    ],
  },
  {
    id: 'saigon-pandan-leaf-vanilla-powder',
    name: 'Pandan Leaf & Vanilla Drip Coffee Powder',
    vietnameseName: 'Cà Phê Lá Dứa Hương Vani',
    tagline: 'Botanical pandan aroma with aromatic vanilla',
    description: 'Pandan leaf botanicals co-roasted with coffee for a herbal, grassy sweet aroma.',
    category: 'flavoured-coffee',
    flavorType: 'Pandan Leaf',
    isFlavoured: true,
    basePriceINR: 410,
    imageUrl: '/images/product-coconut.jpg',
    badge: 'Archived Blend',
    roastLevel: 'Medium',
    caffeineScore: 3,
    tastingNotes: ['Sweet Pandan', 'Creamy Vanilla'],
    originRegion: 'Vietnam',
    shelfLife: '12 Months Freshness',
    rating: 0,
    reviewsCount: 0,
    isActive: false,
    availableSizes: [
      { size: '250g Valve Pouch', priceMultiplier: 1.0, weightGrams: 250 },
    ],
  },
  {
    id: 'dong-thap-lotus-flower-scented-powder',
    name: 'Imperial Lotus Blossom Scented Coffee Powder',
    vietnameseName: 'Cà Phê Ướp Hoa Sen Hoàng Gia',
    tagline: 'Arabica layered with pink lotus blossom stamens',
    description: 'Traditional imperial flower scenting technique applied to coffee.',
    category: 'flavoured-coffee',
    flavorType: 'Lotus Blossom',
    isFlavoured: true,
    basePriceINR: 480,
    imageUrl: '/images/story-discovery.jpg',
    badge: 'Archived Blend',
    roastLevel: 'Light',
    caffeineScore: 2,
    tastingNotes: ['Wild Honey', 'Lotus Petals', 'Citrus Blossom'],
    originRegion: 'Vietnam',
    shelfLife: '12 Months Freshness',
    rating: 0,
    reviewsCount: 0,
    isActive: false,
    availableSizes: [
      { size: '250g Valve Pouch', priceMultiplier: 1.0, weightGrams: 250 },
    ],
  },
  {
    id: 'saigon-heritage-phin-powder',
    name: 'Saigon Heritage Phin Coffee Powder',
    vietnameseName: 'Cà Phê Bột Truyền Thống Sài Gòn',
    tagline: 'House grind tailored for Vietnamese Phin filters',
    description: 'A traditional Vietnamese blend roasted for slow gravity drip extraction.',
    category: 'coffee-powder',
    basePriceINR: 380,
    imageUrl: '/images/vietnamese-phin-drip.jpg',
    badge: 'Archived Blend',
    roastLevel: 'French Butter Roast',
    caffeineScore: 4,
    tastingNotes: ['Bittersweet Cacao', 'Roasted Hazelnut'],
    originRegion: 'Vietnam',
    shelfLife: '12 Months Freshness',
    rating: 0,
    reviewsCount: 0,
    isActive: false,
    availableSizes: [
      { size: '250g Valve Pouch', priceMultiplier: 1.0, weightGrams: 250 },
    ],
  },
  {
    id: 'buon-ma-thuot-peaberry-powder',
    name: 'Peaberry Culi Robusta Powder',
    vietnameseName: 'Cà Phê Bột Culi Đậm Đà',
    tagline: 'Rare round pea-beans with bold caffeine punch',
    description: 'Concentrated round seeds producing heavy body and dark chocolate notes.',
    category: 'coffee-powder',
    basePriceINR: 380,
    imageUrl: '/images/product-black.jpg',
    badge: 'Archived Blend',
    roastLevel: 'Dark',
    caffeineScore: 5,
    tastingNotes: ['Heavy Dark Chocolate', 'Roasted Malt'],
    originRegion: 'Vietnam',
    shelfLife: '12 Months Freshness',
    rating: 0,
    reviewsCount: 0,
    isActive: false,
    availableSizes: [
      { size: '250g Valve Pouch', priceMultiplier: 1.0, weightGrams: 250 },
    ],
  },
  {
    id: 'dalat-highland-typica-powder',
    name: 'Highland Typica Arabica Powder',
    vietnameseName: 'Cà Phê Bột Arabica Typica',
    tagline: 'High altitude Arabica with floral notes',
    description: 'Washed Arabica showcasing citrus blossom and sweet caramel notes.',
    category: 'coffee-powder',
    basePriceINR: 460,
    imageUrl: '/images/story-discovery.jpg',
    badge: 'Archived Blend',
    roastLevel: 'Medium',
    caffeineScore: 2,
    tastingNotes: ['Citrus Blossom', 'Wild Honey'],
    originRegion: 'Vietnam',
    shelfLife: '12 Months Freshness',
    rating: 0,
    reviewsCount: 0,
    isActive: false,
    availableSizes: [
      { size: '250g Valve Pouch', priceMultiplier: 1.0, weightGrams: 250 },
    ],
  },
  {
    id: 'saigon-3in1-instant-sachets',
    name: 'Saigon 3-in-1 Condensed Milk Instant Sachets',
    vietnameseName: 'Cà Phê Sữa Hòa Tan 3in1 Sài Gòn',
    tagline: 'Instant Vietnamese iced milk coffee sachets',
    description: 'Instant blend of coffee crystals and condensed milk powder.',
    category: 'instant-coffee',
    isInstant: true,
    basePriceINR: 340,
    imageUrl: '/images/saigon-iced-coffee.jpg',
    badge: 'Archived Blend',
    roastLevel: 'Medium-Dark',
    caffeineScore: 4,
    tastingNotes: ['Caramelized Milk', 'Dark Cocoa'],
    originRegion: 'Vietnam',
    shelfLife: '18 Months Shelf Stable',
    rating: 0,
    reviewsCount: 0,
    isActive: false,
    availableSizes: [
      { size: 'Box of 20 Sachets', priceMultiplier: 1.0, sachets: 20 },
    ],
  },
  {
    id: 'freeze-dried-pure-black-robusta-jar',
    name: 'Pure Freeze-Dried Black Robusta Crystals (100g Jar)',
    vietnameseName: 'Cà Phê Đen Sấy Lạnh Thuần Khiết 100g',
    tagline: '100% pure freeze-dried coffee crystals',
    description: 'Low-temperature freeze-dried crystals preserving full aromatics.',
    category: 'instant-coffee',
    isInstant: true,
    basePriceINR: 420,
    imageUrl: '/images/product-black.jpg',
    badge: 'Archived Blend',
    roastLevel: 'Dark',
    caffeineScore: 5,
    tastingNotes: ['Clean Black Roast', 'Dark Cocoa'],
    originRegion: 'Vietnam',
    shelfLife: '24 Months Shelf Stable',
    rating: 0,
    reviewsCount: 0,
    isActive: false,
    availableSizes: [
      { size: '100g Glass Jar', priceMultiplier: 1.0, weightGrams: 100 },
    ],
  },
  {
    id: 'buon-ma-thuot-whole-bean-robusta',
    name: 'Vietnamese Robusta Whole Beans (250g)',
    vietnameseName: 'Hạt Cà Phê Robusta Nguyên Chất',
    tagline: 'Slow roasted dark whole beans for dense crema',
    description: 'Glossy dark whole beans yielding rich crema and chocolate fragrance.',
    category: 'whole-bean',
    basePriceINR: 360,
    imageUrl: '/images/story-discovery.jpg',
    badge: 'Archived Blend',
    roastLevel: 'Dark',
    caffeineScore: 5,
    tastingNotes: ['Dense Crema', 'Dark Cacao'],
    originRegion: 'Vietnam',
    shelfLife: '12 Months Freshness',
    rating: 0,
    reviewsCount: 0,
    isActive: false,
    availableSizes: [
      { size: '250g Valve Pouch', priceMultiplier: 1.0, weightGrams: 250 },
    ],
  },
  {
    id: 'dalat-arabica-whole-beans',
    name: 'Highland Typica Whole Beans (250g)',
    vietnameseName: 'Hạt Cà Phê Arabica Typica',
    tagline: 'Highland whole beans with floral aroma',
    description: 'Medium roast whole Arabica beans with jasmine and sweet honey notes.',
    category: 'whole-bean',
    basePriceINR: 440,
    imageUrl: '/images/story-discovery.jpg',
    badge: 'Archived Blend',
    roastLevel: 'Medium',
    caffeineScore: 2,
    tastingNotes: ['Jasmine Floral', 'Sweet Honey'],
    originRegion: 'Vietnam',
    shelfLife: '12 Months Freshness',
    rating: 0,
    reviewsCount: 0,
    isActive: false,
    availableSizes: [
      { size: '250g Valve Pouch', priceMultiplier: 1.0, weightGrams: 250 },
    ],
  },
  {
    id: 'vietnamese-barista-starter-bundle',
    name: 'Vietnamese Home Barista Starter Kit',
    vietnameseName: 'Bộ Quà Tặng Khởi Đầu Pha Cà Phê Phin Hoàn Chỉnh',
    tagline: 'Brewing accessories kit for traditional coffee',
    description: 'Stainless steel Phin dripper with traditional accessories.',
    category: 'brewing-gear',
    basePriceINR: 1190,
    imageUrl: '/images/vietnamese-phin-drip.jpg',
    badge: 'Archived Gear',
    tastingNotes: ['Phin Dripper Included'],
    shelfLife: 'Non-perishable gear',
    rating: 0,
    reviewsCount: 0,
    caffeineScore: 1,
    isActive: false,
    availableSizes: [
      { size: 'Gift Bundle Box', priceMultiplier: 1.0 },
    ],
  },
  {
    id: 'artisan-solid-brass-phin-6oz',
    name: 'Artisan Solid Brass Vietnamese Phin Dripper (6 oz)',
    vietnameseName: 'Phin Cà Phê Đồng Thau Thủ Công 6oz',
    tagline: 'Heavy brass gravity dripper',
    description: 'Traditional solid brass Phin filter with screw-down plate.',
    category: 'brewing-gear',
    basePriceINR: 890,
    imageUrl: '/images/vietnamese-phin-drip.jpg',
    badge: 'Archived Gear',
    tastingNotes: ['Solid Lathed Brass'],
    rating: 0,
    reviewsCount: 0,
    caffeineScore: 1,
    isActive: false,
    availableSizes: [
      { size: 'Single Set', priceMultiplier: 1.0 },
    ],
  },
  {
    id: 'matte-obsidian-stainless-phin-8oz',
    name: 'Matte Obsidian Stainless Steel Phin (8 oz)',
    vietnameseName: 'Phin Inox Đen Mờ Cao Cấp 8oz',
    tagline: 'Food-grade stainless steel in matte obsidian finish',
    description: 'Modern Phin filter with micro-perforations.',
    category: 'brewing-gear',
    basePriceINR: 750,
    imageUrl: '/images/vietnamese-phin-drip.jpg',
    badge: 'Archived Gear',
    tastingNotes: ['Stainless Steel'],
    rating: 0,
    reviewsCount: 0,
    caffeineScore: 1,
    isActive: false,
    availableSizes: [
      { size: 'Single Set', priceMultiplier: 1.0 },
    ],
  },
];

export const VIETNAM_COFFEE_TIMELINE = [
  {
    year: '1857',
    title: 'The First Seedlings in Tonkin',
    description: 'Coffee plants were first introduced to Vietnam, sparking an enduring agricultural and café culture.',
  },
  {
    year: '1920s',
    title: 'Expansion Across the Highlands',
    description: 'Growers recognized Vietnam’s highland plateaus and monsoon climate as well suited to resilient coffee cultivation.',
  },
  {
    year: '1946',
    title: 'Café Ingenuity: Egg & Condensed Milk Traditions',
    description: 'Ingenious pairings like condensed milk iced coffee and whipped egg coffee became beloved local signatures.',
  },
  {
    year: '1986',
    title: 'The Modern Coffee Era',
    description: 'Smallholder growers across Vietnam expanded cultivation, placing Vietnamese coffee prominently on the world map.',
  },
  {
    year: 'Present',
    title: 'Everyday Craft for India',
    description: 'Cà Phê connects authentic Vietnamese coffee traditions and flavour creativity with India’s vibrant coffee drinkers.',
  },
];

export const REGIONAL_COFFEE_TRADITIONS = [
  {
    id: 'hanoi',
    city: 'Hanoi (Hà Nội)',
    title: 'Old Quarter Sabayon & Solitude',
    specialty: 'Cà Phê Trứng (Egg Custard Coffee)',
    description: 'In the lantern-lit alleys of Hanoi, coffee is savored slowly—celebrating warm conversation and dessert-like creations.',
    mood: 'Contemplative, poetic, intellectual, historic',
    imageUrl: '/images/hanoi-egg-coffee.jpg',
  },
  {
    id: 'saigon',
    city: 'Saigon (TP. Hồ Chí Minh)',
    title: 'Sidewalk Energy & Crushed Ice',
    specialty: 'Cà Phê Sữa Đá (Iced Milk Coffee)',
    description: 'Under the tropical sun, tall glasses packed with ice cubes, condensed milk, and bold coffee define everyday street life.',
    mood: 'Vibrant, social, refreshing, timeless',
    imageUrl: '/images/saigon-iced-coffee.jpg',
  },
  {
    id: 'hue',
    city: 'Huế & Central Coast',
    title: 'Balanced Salt & Coastal Coconut',
    specialty: 'Cà Phê Cốt Dừa & Cà Phê Muối',
    description: 'Across Central Vietnam, creative cafés pair dark coffee with toasted coconut cream and gentle salted foam.',
    mood: 'Crafted, serene, harmonious',
    imageUrl: '/images/hue-salted-coffee.jpg',
  },
  {
    id: 'dalat',
    city: 'Highland Cafés',
    title: 'Crisp Mornings & Cocoa Notes',
    specialty: 'Cà Phê Socola & Black Coffee',
    description: 'Cool mountain air pairs naturally with rich cocoa blends and pure black cups brewed patiently at dawn.',
    mood: 'Warm, grounded, aromatic',
    imageUrl: '/images/product-hot-chocolate.jpg',
  },
];

export const HERITAGE_STORIES = [
  {
    id: 'phin-ritual',
    title: 'The Art of Slow Drip (Nghệ Thuật Cà Phê Phin)',
    subtitle: 'Why patience shapes Vietnamese coffee culture',
    excerpt: 'The Phin filter turned morning coffee into a deliberate, calming daily pause across Vietnamese homes and cafés.',
    content: 'Even as busy schedules favour quick single-serve formats, the spirit of slowing down for an aromatic cup remains at the heart of Vietnamese hospitality.',
    imageUrl: '/images/vietnamese-phin-drip.jpg',
    highlight: 'Vietnamese coffee is never rushed—even when enjoyed effortlessly from a sachet.',
  },
  {
    id: 'robusta-revolution',
    title: 'Distinctive Body & Cocoa Warmth',
    subtitle: 'Why Vietnamese-style coffee tastes unmistakable',
    excerpt: 'Celebrated for full body and rich roasted character, Vietnamese-style coffee pairs seamlessly with milk, cocoa, coconut, and ice.',
    content: 'This bold balance makes Vietnamese instant and flavoured coffees shine whether you drink them steaming hot or poured over ice in Indian summers.',
    imageUrl: '/images/product-black.jpg',
    highlight: 'Bold body, comforting chocolate warmth, and unmistakable presence in every sip.',
  },
  {
    id: 'condensed-milk-culture',
    title: 'Lon Sữa Đặc: Inspiration Behind 3-in-1',
    subtitle: 'Sweetened dairy sweetness meets roasted coffee',
    excerpt: 'Pairing bold coffee with sweetened condensed milk became an iconic signature across Vietnam.',
    content: 'Our 3-in-1 format draws inspiration from that classic creamy balance, delivering smooth sweetness and roasted coffee depth in seconds.',
    imageUrl: '/images/product-3in1.jpg',
    highlight: 'The iconic harmony of dark roasted coffee and velvety sweetness.',
  },
  {
    id: 'sidewalk-culture',
    title: 'Everyday Moments & Shared Tables',
    subtitle: 'Bringing Vietnamese coffee warmth to Indian routines',
    excerpt: 'From morning desk focus to relaxed weekend chats, coffee connects people across cultures.',
    content: 'Cà Phê introduces accessible, flavour-forward Vietnamese formats to India’s growing community of coffee explorers and gifting customers.',
    imageUrl: '/images/story-discovery.jpg',
    highlight: 'From Vietnam With Love—crafted for India’s daily coffee rituals.',
  },
];

export const CURRENCY_RATES: Record<string, { code: string; symbol: string; rate: number; name: string; label: string }> = {
  INR: { code: 'INR', symbol: '₹', rate: 1.0, name: 'Indian Rupee', label: 'INR (₹)' },
  USD: { code: 'USD', symbol: '$', rate: 0.012, name: 'US Dollar', label: 'USD ($)' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.011, name: 'Euro', label: 'EUR (€)' },
  GBP: { code: 'GBP', symbol: '£', rate: 0.0095, name: 'British Pound', label: 'GBP (£)' },
  AED: { code: 'AED', symbol: 'AED ', rate: 0.044, name: 'UAE Dirham', label: 'AED' },
  SGD: { code: 'SGD', symbol: 'S$', rate: 0.016, name: 'Singapore Dollar', label: 'SGD (S$)' },
  VND: { code: 'VND', symbol: '₫', rate: 295.0, name: 'Vietnamese Đồng', label: 'VND (₫)' },
};

let liveProductsCache: ProductItem[] = [...PRODUCT_ITEMS];

function enrichAndNormalizeProduct(p: ProductItem): ProductItem {
  const localMatch = PRODUCT_ITEMS.find((item) => item.id === p.id);
  const mappedLocalImg = LOCAL_PRODUCT_IMAGE_MAP[p.id];
  const isLegacyChocolateMismatch =
    p.id === 'chocolate-coffee' && p.imageUrl === '/images/product-chocolate-mocha.jpg';
  const safeImageUrl =
    p.imageUrl && !p.imageUrl.includes('unsplash.com') && !isLegacyChocolateMismatch
      ? p.imageUrl
      : mappedLocalImg || localMatch?.imageUrl || '/images/hero-ritual.jpg';

  const safeReviewsCount = Number(p.reviewsCount || 0);
  const safeRating = safeReviewsCount > 0 ? Number(p.rating || 0) : 0;

  return {
    ...(localMatch || {}),
    ...p,
    imageUrl: safeImageUrl,
    rating: safeRating,
    reviewsCount: safeReviewsCount,
    collectionType: p.collectionType || localMatch?.collectionType || (p.category === 'flavoured-coffee' ? 'signatures' : p.category === 'discovery' ? 'discovery' : 'originals'),
    productFormatLabel: p.productFormatLabel || localMatch?.productFormatLabel,
    netQuantity: p.netQuantity || localMatch?.netQuantity,
    servingsInfo: p.servingsInfo || localMatch?.servingsInfo,
    ingredientsNote: p.ingredientsNote || localMatch?.ingredientsNote,
    storageInstructions: p.storageInstructions || localMatch?.storageInstructions,
    prepInstructions: p.prepInstructions || localMatch?.prepInstructions,
    faqs: p.faqs || localMatch?.faqs,
    flavorAccent: p.flavorAccent || localMatch?.flavorAccent,
    brewRecipe: p.brewRecipe || BREW_RECIPES[p.id] || localMatch?.brewRecipe,
  };
}

export function syncLiveProducts(products: ProductItem[]): void {
  if (!Array.isArray(products) || products.length === 0) return;
  const enriched = products.map(enrichAndNormalizeProduct);

  // Ensure planned discovery box remains present if not yet in remote DB
  const discoveryItem = PRODUCT_ITEMS.find((p) => p.id === 'vietnamese-coffee-discovery-pack');
  if (discoveryItem && !enriched.some((p) => p.id === discoveryItem.id)) {
    enriched.push(discoveryItem);
  }

  liveProductsCache = enriched;

  enriched.forEach((newP) => {
    const idx = PRODUCT_ITEMS.findIndex((p) => p.id === newP.id);
    if (idx !== -1) {
      PRODUCT_ITEMS[idx] = { ...PRODUCT_ITEMS[idx], ...newP };
    } else {
      PRODUCT_ITEMS.push(newP);
    }
  });

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('caphe_products_updated', { detail: enriched }));
  }
}

export async function fetchLiveProducts(): Promise<ProductItem[]> {
  try {
    const res = await fetch('/api/products');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.products)) {
        syncLiveProducts(data.products);
        return liveProductsCache;
      }
    }
  } catch (err) {
    console.warn('[Products] Using bundled products fallback:', err);
  }
  return liveProductsCache;
}

export function getProductById(id: string): ProductItem | undefined {
  if (!id) return undefined;
  const clean = id.toLowerCase().trim();
  const foundLive = liveProductsCache.find((p) => p.id.toLowerCase() === clean);
  const item = foundLive || PRODUCT_ITEMS.find((p) => p.id.toLowerCase() === clean);
  return item ? enrichAndNormalizeProduct(item) : undefined;
}

if (typeof window !== 'undefined') {
  setTimeout(() => {
    fetchLiveProducts();
  }, 100);
}
