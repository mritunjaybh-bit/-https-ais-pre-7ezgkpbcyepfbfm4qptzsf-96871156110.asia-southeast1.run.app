import { BlogPost } from '../types';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'how-to-brew-vietnamese-phin-coffee',
    slug: 'how-to-brew-vietnamese-phin-coffee',
    title: 'How to Brew Vietnamese Phin Coffee: A Step-by-Step Guide',
    excerpt: 'Master the meditative art of the traditional Vietnamese Phin gravity filter with our authentic slow-drip technique, grind advice, and condensed milk layering secrets.',
    publishDate: '',
    dateISO: '',
    readTime: '6 min read',
    category: 'Brewing Guides',
    featuredImage: '/images/vietnamese-phin-drip.jpg',
    imageCaption: 'The stainless steel Phin filter: gravity drip brewing over a layer of sweetened condensed milk.',
    author: {
      name: 'Cà Phê Editorial',
      role: 'Vietnamese Coffee Tradition',
      avatar: '/images/vietnamese-phin-drip.jpg',
    },
    metaTitle: 'How to Brew Vietnamese Phin Coffee: Step-by-Step Guide | Cà Phê',
    metaDescription: 'Learn how to brew authentic Vietnamese Phin coffee at home. Master the slow-drip gravity filter, grind size, coffee-to-water ratio, and condensed milk layering.',
    tags: ['Phin Filter', 'Brew Guide', 'Cà Phê Sữa Đá', 'Home Barista', 'Robusta'],
    content: [
      {
        type: 'paragraph',
        text: 'In an era dominated by rapid espresso machines and high-tech pour-over kettles, the traditional Vietnamese Phin (phin cà phê) stands as a testament to patience, mindfulness, and sensory satisfaction. Dating back to the 19th century, this compact metal dripper requires zero paper filters, zero electricity, and no fragile glassware. Instead, it relies on simple physics: gravity, water pressure, and a micro-perforated damper plate.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Anatomy of a Vietnamese Phin Filter',
      },
      {
        type: 'paragraph',
        text: 'Before brewing your first cup, it helps to understand the four stainless steel components that work in harmony inside the Phin:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'The Base Plate (Đĩa phin): Sits securely atop your drinking glass or ceramic mug to collect the dripping extract.',
          'The Brewing Chamber (Thân phin): Holds the coffee grounds and hot water reservoir.',
          'The Gravity Damper / Press (Gài phin): A perforated internal disc placed directly onto the dry grounds to gently compress them and ensure even water saturation.',
          'The Lid (Nắp phin): Retains steaming heat during extraction and later flips upside-down to serve as a drip tray for the spent chamber.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Essential Ingredients & Brewing Ratios',
      },
      {
        type: 'paragraph',
        text: 'Because Vietnamese coffee is brewed strong and concentrated (comparable in density to a double espresso), getting the coffee-to-water ratio right is crucial for proper extraction.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'Coffee Powder: 20 to 25 grams of coarse-ground Robusta or Robusta-Arabica blend (similar in texture to coarse sea salt or raw demerara sugar).',
          'Hot Water: 100 to 120 ml of fresh, filtered water heated to 93°C–96°C (just off the boil).',
          'Sweetened Condensed Milk: 1.5 to 2 tablespoons (approx. 25–30 ml) spooned into the bottom of the glass.',
          'Ice: Large, dense ice cubes if serving as Cà Phê Sữa Đá.',
        ],
      },
      {
        type: 'callout',
        title: 'Grind Size Is Everything',
        text: 'If your grind is too fine (like espresso), the damper holes will clog and water will pool without dripping. If it is too coarse (like French press), water will gush through in under 90 seconds without extracting the deep cacao and caramelized notes. Aim for a gritty, coarse sand texture.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Step-by-Step Brewing Instructions',
      },
      {
        type: 'heading',
        level: 3,
        text: 'Step 1: Prep Your Glass & Condensed Milk',
      },
      {
        type: 'paragraph',
        text: 'If you enjoy your coffee sweet and creamy, spoon 1.5 to 2 tablespoons of condensed milk into the bottom of a transparent heat-proof glass. For black coffee (Cà Phê Đen), simply preheat your glass with a splash of hot water.',
      },
      {
        type: 'heading',
        level: 3,
        text: 'Step 2: Add Coffee & Settle the Bed',
      },
      {
        type: 'paragraph',
        text: 'Assemble the Phin base plate and chamber onto the glass. Add 20–25g of ground coffee. Gently shake the chamber side to side to distribute the bed evenly. Place the gravity damper inside and press down gently with your finger. Do not tamp hard — a gentle nudge to level the bed is all that is needed.',
      },
      {
        type: 'heading',
        level: 3,
        text: 'Step 3: The 30-Second Bloom (Ủ Cà Phê)',
      },
      {
        type: 'paragraph',
        text: 'Pour approximately 20–25 ml of hot water (just enough to submerge the damper). Place the lid on top and allow the grounds to absorb the moisture for 30 to 45 seconds. This critical blooming phase expands the coffee particles, releases carbon dioxide gas, and primes the bed for optimal flavor extraction.',
      },
      {
        type: 'heading',
        level: 3,
        text: 'Step 4: The Main Pour & Slow Drip',
      },
      {
        type: 'paragraph',
        text: 'Remove the lid, pour the remaining 80–90 ml of hot water up to the brim of the chamber, and replace the lid. Within 15 to 20 seconds, the first glistening dark drops should begin to fall steadily into the glass — roughly one drop per second. The entire dripping cycle should take between 4 and 5 minutes.',
      },
      {
        type: 'quote',
        text: 'In Vietnam, the slow dripping of the Phin is a daily ritual called "Cà phê ngồi" — sitting, slowing down, and watching time dissolve drop by drop.',
        author: 'Saigon Street Wisdom',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Step 5: Stir, Chill & Savor',
      },
      {
        type: 'paragraph',
        text: 'Once the final drops subside, flip the Phin lid upside down on your counter and rest the brew chamber on top of it to catch stray droplets. Use a long spoon to stir the deep, mahogany coffee concentrate into the velvety condensed milk until it transforms into a luscious caramel-hued nectar.',
      },
      {
        type: 'paragraph',
        text: 'Drink it piping hot as Cà Phê Sữa Nóng, or pour it over a tall glass filled with ice cubes to create the world-famous Cà Phê Sữa Đá. Sip slowly and enjoy the bold, buttery symphony of dark chocolate, hazelnut, and sweet cream.',
      },
    ],
  },
  {
    id: 'vietnamese-coffee-vs-regular-coffee-what-makes-it-different',
    slug: 'vietnamese-coffee-vs-regular-coffee-what-makes-it-different',
    title: 'Vietnamese Coffee vs. Regular Coffee: What Makes It Different?',
    excerpt: 'From heavy-body Robusta beans and buttery slow-roasting traditions to sweetened condensed milk, discover why Vietnamese coffee stands in a class of its own.',
    publishDate: '',
    dateISO: '',
    readTime: '5 min read',
    category: 'Coffee Knowledge',
    featuredImage: '/images/product-black.jpg',
    imageCaption: 'Bold Vietnamese coffee preparation compared to standard light-roast filter styles.',
    author: {
      name: 'Cà Phê Editorial',
      role: 'Vietnamese Coffee Tradition',
      avatar: '/images/product-black.jpg',
    },
    metaTitle: 'Vietnamese Coffee vs Regular Coffee: What Makes It Different?',
    metaDescription: 'Discover what sets Vietnamese coffee apart: potent Robusta beans, traditional roast profiles, Phin slow gravity extraction, and sweet condensed milk.',
    tags: ['Robusta', 'Coffee Beans', 'Roasting', 'Condensed Milk', 'Coffee Tradition'],
    content: [
      {
        type: 'paragraph',
        text: 'Anyone who has taken their very first sip of authentic Vietnamese coffee will tell you the same thing: it is not simply coffee with a bit of milk. It is an entirely distinct sensory category. Thick, aromatic, and delivering an unmistakable character, Vietnamese coffee differs from western drip coffee, espresso, or pour-overs in several foundational ways.',
      },
      {
        type: 'heading',
        level: 2,
        text: '1. The Bean Species: Robusta Tradition',
      },
      {
        type: 'paragraph',
        text: 'While western third-wave cafés have historically centered around Arabica beans, Vietnam is the world’s leading producer of Coffea canephora (Robusta). The vast majority of Vietnam’s coffee harvest consists of Robusta.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'High Intensity: Robusta contains naturally higher caffeine density than standard Arabica beans, giving it a commanding bold character.',
          'Lower Acidity: Robusta is known for low perceived acidity, delivering deep, earthy, dark chocolate, and toasted notes.',
          'Rich Body & Viscosity: Robusta possesses natural body and soluble solids, resulting in a notably heavier mouthfeel.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: '2. Roasting & Flavour Tradition',
      },
      {
        type: 'paragraph',
        text: 'Whereas many western roasters prioritize light floral acidity, traditional Vietnamese coffee traditions celebrate deep roasted warmth, cocoa depth, and caramelised character.',
      },
      {
        type: 'callout',
        title: 'Did You Know?',
        text: 'Because Vietnamese coffee produces rich body, it does not taste watered-down when poured over melting ice. It holds its bold profile from the first sip to the last drop.',
      },
      {
        type: 'heading',
        level: 2,
        text: '3. Extraction Method & Everyday Convenience',
      },
      {
        type: 'paragraph',
        text: 'Whether slow-dripped in a metal Phin or prepared conveniently from single-serve sachets crafted for Indian kitchens, the hallmark of Vietnamese coffee remains concentrated richness balanced with effortless warmth.',
      },
      {
        type: 'quote',
        text: 'Bold roasted character balanced with smooth sweetness defines classic Vietnamese café culture.',
        author: 'Vietnamese Tradition',
      },
    ],
  },
  {
    id: 'history-of-ca-phe-sua-da-vietnamese-iced-coffee',
    slug: 'history-of-ca-phe-sua-da-vietnamese-iced-coffee',
    title: 'The History of Cà Phê Sữa Đá (Vietnamese Iced Coffee)',
    excerpt: 'Explore how culinary ingenuity, tropical climate, and dairy traditions sparked the invention of Vietnam’s iconic iced milk coffee.',
    publishDate: '',
    dateISO: '',
    readTime: '7 min read',
    category: 'Heritage & Culture',
    featuredImage: '/images/saigon-iced-coffee.jpg',
    imageCaption: 'A classic glass of Vietnamese iced coffee layered over sweetened condensed milk.',
    author: {
      name: 'Cà Phê Editorial',
      role: 'Vietnamese Coffee Tradition',
      avatar: '/images/saigon-iced-coffee.jpg',
    },
    metaTitle: "The History of Cà Phê Sữa Đá: Vietnam's Iconic Iced Milk Coffee",
    metaDescription: "Uncover the story behind Vietnam's beloved Cà Phê Sữa Đá—where bold roasted coffee meets sweetened condensed milk and ice.",
    tags: ['History', 'Vietnamese Coffee', 'Cà Phê Sữa Đá', 'Heritage', 'Origins'],
    content: [
      {
        type: 'paragraph',
        text: 'Walk through bustling Vietnamese cafés on a warm morning, and the clinking of spoons against tall glasses filled with ice greets every street corner. This is Cà Phê Sữa Đá: an everyday cultural institution.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'The Introduction of Coffee to Vietnam',
      },
      {
        type: 'paragraph',
        text: 'Coffee arrived in Vietnam in the mid-19th century. Growers eventually found that the climate and terrain across Vietnam’s inland regions suited hearty, full-bodied Robusta.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'The Condensed Milk Tradition',
      },
      {
        type: 'paragraph',
        text: 'In tropical environments before widespread refrigeration, fresh milk spoiled quickly. Sweetened condensed milk remained shelf-stable—and its thick, caramelised sweetness proved a natural partner to intensely roasted coffee.',
      },
      {
        type: 'callout',
        title: 'A Natural Pairing',
        text: 'What began as practical ingenuity became a celebrated pairing worldwide—especially welcome in warm weather across Vietnam and India alike.',
      },
      {
        type: 'quote',
        text: 'To drink Cà Phê Sữa Đá is to taste a balance of strength, warmth, and simplicity.',
        author: 'Cà Phê Editorial',
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  if (!slug) return undefined;
  const cleanSlug = slug.toLowerCase().trim();
  return BLOG_POSTS.find((p) => p.slug.toLowerCase() === cleanSlug);
}

export function getAllBlogPosts(): BlogPost[] {
  return [...BLOG_POSTS];
}

export function getRecentBlogPosts(excludeSlug?: string, limit: number = 2): BlogPost[] {
  return BLOG_POSTS.filter((p) => p.slug !== excludeSlug).slice(0, limit);
}
