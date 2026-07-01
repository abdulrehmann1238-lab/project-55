export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  description: string;
  longDescription: string;
  ageGroup: "0-2" | "3-5" | "6-8" | "all";
  rating: number;
  reviewsCount: number;
  images: string[];
  colors?: { name: string; hex: string }[];
  sizes?: string[];
  stockLevel: number;
  materials: string;
  dimensions: string;
  features: string[];
  reviews: Review[];
  isNewArrival?: boolean;
  isBestSeller?: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
}

export interface PrintableActivity {
  id: string;
  title: string;
  description: string;
  ageGroup: string;
  difficulty: "Easy" | "Medium" | "Advanced";
  pages: number;
  downloadUrl: string;
  thumbnail: string;
}

// Custom-crafted premium vector SVG data-URIs matching Scandinavian / Montessori pastel design.
// URL-safe characters are used; colors match our color system.
const svgs = {
  blocks1: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' fill='none'><rect width='400' height='400' fill='%23FAF9F5'/><rect x='100' y='260' width='200' height='50' rx='8' fill='%23A4C3D2' stroke='%232E3A3F' stroke-width='3'/><rect x='140' y='190' width='120' height='70' rx='8' fill='%23F28482' stroke='%232E3A3F' stroke-width='3'/><polygon points='200,80 250,190 150,190' fill='%23FED166' stroke='%232E3A3F' stroke-width='3'/><circle cx='200' cy='225' r='15' fill='%23FFFFFF' stroke='%232E3A3F' stroke-width='2'/></svg>",
  blocks2: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' fill='none'><rect width='400' height='400' fill='%23F5EFEB'/><circle cx='130' cy='280' r='40' fill='%23F7D1CD' stroke='%232E3A3F' stroke-width='3'/><rect x='200' y='200' width='80' height='120' rx='12' fill='%2381B29A' stroke='%232E3A3F' stroke-width='3'/><rect x='90' y='160' width='80' height='80' rx='40' fill='%23A4C3D2' stroke='%232E3A3F' stroke-width='3'/></svg>",
  
  book1: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' fill='none'><rect width='400' height='400' fill='%23E8F1F5'/><path d='M80 140 C140 110, 200 130, 200 130 C200 130, 260 110, 320 140 L320 280 C260 250, 200 270, 200 270 C200 270, 140 250, 80 280 Z' fill='%23FFFFFF' stroke='%232E3A3F' stroke-width='3'/><path d='M200 130 L200 270' stroke='%232E3A3F' stroke-width='3'/><path d='M 120 180 L 160 180' stroke='%23FAF9F5' stroke-width='2' stroke-linecap='round'/><path d='M 240 180 L 280 180' stroke='%23FAF9F5' stroke-width='2' stroke-linecap='round'/><path d='M 120 210 L 170 210' stroke='%23FAF9F5' stroke-width='2' stroke-linecap='round'/><path d='M 230 210 L 280 210' stroke='%23FAF9F5' stroke-width='2' stroke-linecap='round'/><path d='M 120 150 L 140 130 L 125 160' fill='%23F28482'/></svg>",
  book2: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' fill='none'><rect width='400' height='400' fill='%23FAF9F5'/><path d='M100 100 L300 100 L300 300 L100 300 Z' fill='%2381B29A' stroke='%232E3A3F' stroke-width='3'/><path d='M120 80 L320 80 L320 280 L300 300' fill='%23A8DADC' stroke='%232E3A3F' stroke-width='3'/><circle cx='200' cy='200' r='30' fill='%23FED166'/></svg>",

  puzzle1: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' fill='none'><rect width='400' height='400' fill='%23EAF2EE'/><circle cx='200' cy='200' r='140' fill='%23F5EFEB' stroke='%232E3A3F' stroke-width='3'/><circle cx='200' cy='200' r='100' stroke='%23BFC0C0' stroke-width='2' stroke-dasharray='5 5'/><circle cx='200' cy='200' r='60' stroke='%23BFC0C0' stroke-width='2'/><circle cx='200' cy='200' r='20' fill='%23FED166' stroke='%232E3A3F' stroke-width='2'/><circle cx='260' cy='200' r='12' fill='%23F28482' stroke='%232E3A3F' stroke-width='2'/><circle cx='140' cy='140' r='18' fill='%23A4C3D2' stroke='%232E3A3F' stroke-width='2'/></svg>",
  puzzle2: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' fill='none'><rect width='400' height='400' fill='%23FAF9F5'/><path d='M100 100 H300 V300 H100 Z' fill='%23EAE3D9' stroke='%232E3A3F' stroke-width='3'/><circle cx='150' cy='150' r='20' fill='%23F28482'/><rect x='220' y='210' width='40' height='40' fill='%2381B29A'/></svg>",

  backpack1: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' fill='none'><rect width='400' height='400' fill='%23FFF0EF'/><path d='M120 160 C120 100, 280 100, 280 160 L280 320 C280 330, 270 340, 260 340 L140 340 C130 340, 120 330, 120 320 Z' fill='%23F7D1CD' stroke='%232E3A3F' stroke-width='3'/><path d='M150 240 L250 240 C260 240, 260 300, 250 300 L150 300 C140 300, 140 240, 150 240 Z' fill='%23FAF9F5' stroke='%232E3A3F' stroke-width='2.5'/><rect x='180' y='80' width='40' height='30' rx='10' fill='none' stroke='%232E3A3F' stroke-width='3'/></svg>",
  backpack2: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' fill='none'><rect width='400' height='400' fill='%23EAF2EE'/><path d='M120 160 C120 100, 280 100, 280 160 L280 320 C280 330, 270 340, 260 340 L140 340 C130 340, 120 330, 120 320 Z' fill='%2381B29A' stroke='%232E3A3F' stroke-width='3'/><circle cx='200' cy='200' r='10' fill='%23FFFFFF'/></svg>",

  weather1: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' fill='none'><rect width='400' height='400' fill='%23FEF1E6'/><rect x='80' y='80' width='240' height='240' rx='24' fill='%23FFFFFF' stroke='%232E3A3F' stroke-width='3'/><circle cx='200' cy='170' r='60' stroke='%232E3A3F' stroke-width='2'/><line x1='200' y1='170' x2='235' y2='140' stroke='%23F28482' stroke-width='4' stroke-linecap='round'/><path d='M100 270 C100 260, 120 260, 130 270' stroke='%23A4C3D2' stroke-width='3'/><circle cx='280' cy='270' r='15' fill='%23FED166'/></svg>",
  weather2: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' fill='none'><rect width='400' height='400' fill='%23FAF9F5'/><circle cx='200' cy='200' r='80' fill='%23A4C3D2'/><path d='M160 200 Q200 160 240 200' stroke='%23FFFFFF' stroke-width='5'/></svg>",

  romper1: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' fill='none'><rect width='400' height='400' fill='%23FAF9F5'/><path d='M130 100 L270 100 L290 140 L270 180 L270 300 L220 330 L200 300 L180 330 L130 300 L130 180 L110 140 Z' fill='%23F7D1CD' stroke='%232E3A3F' stroke-width='3'/><circle cx='200' cy='150' r='5' fill='%23EAE3D9'/><circle cx='200' cy='200' r='5' fill='%23EAE3D9'/><circle cx='200' cy='250' r='5' fill='%23EAE3D9'/></svg>",
  romper2: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' fill='none'><rect width='400' height='400' fill='%23EAF2EE'/><path d='M130 100 L270 100 L290 140 L270 180 L270 300 L220 330 L200 300 L180 330 L130 300 L130 180 L110 140 Z' fill='%2381B29A' stroke='%232E3A3F' stroke-width='3'/></svg>",

  bundle1: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' fill='none'><rect width='400' height='400' fill='%23EAE3D9'/><rect x='80' y='160' width='240' height='160' rx='16' fill='%23FAF9F5' stroke='%232E3A3F' stroke-width='3'/><path d='M80 160 L140 100 L260 100 L320 160' fill='none' stroke='%232E3A3F' stroke-width='3'/><circle cx='200' cy='240' r='20' fill='%23F28482'/></svg>",
  
  crayons1: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' fill='none'><rect width='400' height='400' fill='%23FFF0EF'/><rect x='100' y='140' width='200' height='180' rx='12' fill='%23FED166' stroke='%232E3A3F' stroke-width='3'/><path d='M120 140 L120 80' stroke='%23F28482' stroke-width='10' stroke-linecap='round'/><path d='M160 140 L160 80' stroke='%23A4C3D2' stroke-width='10' stroke-linecap='round'/><path d='M200 140 L200 80' stroke='%2381B29A' stroke-width='10' stroke-linecap='round'/><path d='M240 140 L240 80' stroke='%23F28482' stroke-width='10' stroke-linecap='round'/></svg>",

  blog1: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500' fill='none'><rect width='800' height='500' fill='%23FAF9F5'/><rect x='100' y='320' width='600' height='30' fill='%23EAE3D9' stroke='%232E3A3F' stroke-width='3'/><rect x='120' y='180' width='30' height='140' fill='%23EAE3D9' stroke='%232E3A3F' stroke-width='3'/><rect x='650' y='180' width='30' height='140' fill='%23EAE3D9' stroke='%232E3A3F' stroke-width='3'/><circle cx='200' cy='280' r='30' fill='%23A4C3D2'/><rect x='320' y='250' width='60' height='60' rx='6' fill='%23F28482'/><polygon points='500,250 540,310 460,310' fill='%23FED166'/></svg>",
  blog2: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500' fill='none'><rect width='800' height='500' fill='%23E8F1F5'/><rect x='100' y='150' width='240' height='180' rx='16' fill='%23BFC0C0' stroke='%232E3A3F' stroke-width='3'/><line x1='120' y1='170' x2='320' y2='310' stroke='%23F28482' stroke-width='6'/><line x1='320' y1='170' x2='120' y2='310' stroke='%23F28482' stroke-width='6'/><rect x='460' y='150' width='240' height='180' rx='16' fill='%23FFFFFF' stroke='%232E3A3F' stroke-width='3'/><rect x='520' y='260' width='120' height='30' fill='%2381B29A'/><rect x='545' y='210' width='70' height='50' fill='%23FED166'/></svg>",

  avatar1: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='none'><circle cx='50' cy='50' r='50' fill='%23F7D1CD'/><circle cx='50' cy='45' r='20' fill='%23FFFFFF'/><circle cx='42' cy='43' r='2' fill='%232E3A3F'/><circle cx='58' cy='43' r='2' fill='%232E3A3F'/><path d='M45 55 Q50 60 55 55' stroke='%232E3A3F' stroke-width='2' fill='none'/></svg>",
  avatar2: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='none'><circle cx='50' cy='50' r='50' fill='%23A4C3D2'/><circle cx='50' cy='45' r='20' fill='%23FFFFFF'/><circle cx='42' cy='43' r='2.5' fill='%232E3A3F'/><circle cx='58' cy='43' r='2.5' fill='%232E3A3F'/><path d='M43 55 Q50 50 57 55' stroke='%232E3A3F' stroke-width='2.5' fill='none'/></svg>"
};

export const mockProducts: Product[] = [
  {
    id: "prod-1",
    slug: "wooden-stacking-blocks",
    name: "Pomy Wooden Stacking Blocks",
    category: "Toys",
    price: 39,
    originalPrice: 45,
    description: "A gorgeous set of 16 building blocks in soft, child-safe Scandinavian tones, crafted from sustainable birch wood.",
    longDescription: "Encourage motor skills, spatial reasoning, and creative play with Pomy's signature stacking blocks. Each block is meticulously hand-sanded to avoid any rough edges and finished with organic water-based stains. The soft pastel color scheme matches Montessori educational principles, avoiding over-stimulation while offering delightful play.",
    ageGroup: "0-2",
    rating: 4.9,
    reviewsCount: 124,
    images: [svgs.blocks1, svgs.blocks2],
    colors: [
      { name: "Sage", hex: "#81B29A" },
      { name: "Coral", hex: "#F28482" },
      { name: "Sky", hex: "#A4C3D2" },
      { name: "Peach", hex: "#F7D1CD" }
    ],
    sizes: ["Standard (16 Pcs)", "Deluxe (32 Pcs)"],
    stockLevel: 7,
    materials: "100% Certified Sustainable Birchwood, water-based safe lacquer",
    dimensions: "Blocks average 4cm x 4cm x 4cm. Tray is 18cm x 18cm x 5cm.",
    features: [
      "Develops fine motor skills and hand-eye coordination",
      "Finished with completely non-toxic, child-safe natural paints",
      "Comes in an elegant canvas drawstring bag and solid wood tray",
      "Designed in Copenhagen, conforming to EN71 standards"
    ],
    reviews: [
      {
        id: "rev-1-1",
        author: "Sarah M.",
        rating: 5,
        date: "2026-05-12",
        comment: "Absolutely beautiful! The texture of the wood is so soft and the pastel colors look stunning in the playroom. Highly recommend.",
        verified: true
      },
      {
        id: "rev-1-2",
        author: "Jonas K.",
        rating: 4,
        date: "2026-04-30",
        comment: "Very premium feel. My 18-month-old spends hours stackings them. Wish the drawstring bag was slightly larger to fit them back easily, but otherwise perfect.",
        verified: true
      }
    ],
    isBestSeller: true
  },
  {
    id: "prod-2",
    slug: "skybound-adventures-book",
    name: "Pomy's Skybound Adventures Hardcover",
    category: "Books",
    price: 18,
    description: "An enchanting hardcover storybook following Little Bear Pomy's flight in a paper airplane, teaching values of courage and kindness.",
    longDescription: "Pomy's Skybound Adventures is a custom-illustrated hardcover book designed for bedtime reading. Featuring high-quality editorial layouts and soft watercolor imagery, the book follows Pomy (our cute mascot) as he flies over mountains, talks to stars, and helps a lost butterfly. Crafted on heavy FSC-certified matte paper.",
    ageGroup: "3-5",
    rating: 4.8,
    reviewsCount: 89,
    images: [svgs.book1, svgs.book2],
    stockLevel: 45,
    materials: "FSC-certified heavyweight matte paper, soy-based inks",
    dimensions: "22cm x 28cm. 36 pages.",
    features: [
      "Original story written by child psychologists",
      "Fosters bedtime relaxation with calming color schemes",
      "Beautiful linen spine details for book collectors",
      "Includes a special DIY paper airplane instructions page at the back"
    ],
    reviews: [
      {
        id: "rev-2-1",
        author: "Elena R.",
        rating: 5,
        date: "2026-06-01",
        comment: "This has quickly become my daughter's favorite bedtime story. The illustration style is warm and calming, similar to Pixar. Delightful book.",
        verified: true
      }
    ],
    isNewArrival: true
  },
  {
    id: "prod-3",
    slug: "solar-system-nesting-puzzle",
    name: "Solar System Wooden Nesting Puzzle",
    category: "Puzzles",
    price: 34,
    description: "A gorgeous multi-layered wooden puzzle introducing the orbital positions and size relations of celestial bodies.",
    longDescription: "Our Solar System Nesting Puzzle makes learning astronomy tactile and satisfying. The multi-layered nesting design allows children to lift layers, discovering orbital paths and planetary sizes. Each planet is colored with soft Montessori-inspired hues, matching real celestial hues without visual over-stimulation.",
    ageGroup: "6-8",
    rating: 5.0,
    reviewsCount: 54,
    images: [svgs.puzzle1, svgs.puzzle2],
    stockLevel: 15,
    materials: "Organic Birch Plywood, hand-painted details",
    dimensions: "30cm diameter circular puzzle tray. 9 planetary pegs.",
    features: [
      "3-tiered nesting layout displays orbital orbits",
      "Engraved planetary details with labels in elegant sans typography",
      "Develops tactile problem solving and early astronomy interests",
      "Large pegs suitable for comfortable childhood grips"
    ],
    reviews: [
      {
        id: "rev-3-1",
        author: "David H.",
        rating: 5,
        date: "2026-06-25",
        comment: "Incredibly educational. My 6 year old has memorized all the planet orders. The wooden carvings feel so luxury, like a work of art.",
        verified: true
      }
    ],
    isBestSeller: true
  },
  {
    id: "prod-4",
    slug: "little-explorer-canvas-backpack",
    name: "Little Explorer Recycled Canvas Backpack",
    category: "Backpacks",
    price: 52,
    description: "A water-resistant backpack built from recycled materials, with custom-sized straps, chest clips, and lightweight padding.",
    longDescription: "Crafted for toddler shoulders and school-age expeditions, our Little Explorer Canvas Backpack is both lightweight and exceptionally durable. Made from 100% recycled cotton canvas with a water-repellent biological coating, it features customizable chest straps to prevent slipping, side pockets for drink bottles, and inner sleeves for books and printable activities.",
    ageGroup: "3-5",
    rating: 4.7,
    reviewsCount: 76,
    images: [svgs.backpack1, svgs.backpack2],
    colors: [
      { name: "Sage", hex: "#81B29A" },
      { name: "Peach", hex: "#F7D1CD" },
      { name: "Sand", hex: "#EAE3D9" }
    ],
    stockLevel: 3,
    materials: "100% Recycled Water-Repellent Cotton Canvas, metal zippers, cotton straps",
    dimensions: "32cm H x 24cm W x 12cm D. Volume: 9 Liters.",
    features: [
      "Adjustable ergonomic shoulder straps with safety chest harness",
      "Dual elasticized side pockets, spacious front pouch",
      "Wipeable inner lining with personalized write-on name label",
      "Easy-pull premium corded zipper tracks"
    ],
    reviews: [
      {
        id: "rev-4-1",
        author: "Marta P.",
        rating: 5,
        date: "2026-05-18",
        comment: "This is the absolute best kindergarten backpack. It fits her lunchbox, water bottle, and a change of clothes. The chest buckle keeps it securely in place.",
        verified: true
      }
    ],
    isBestSeller: true
  },
  {
    id: "prod-5",
    slug: "weather-educational-clock",
    name: "Montessori Interactive Weather Station",
    category: "Educational Games",
    price: 45,
    description: "An interactive educational dashboard to learn seasons, months, weather, temperature, and times of the day.",
    longDescription: "The Pomy Weather Station is an aesthetic wooden board with slider pegs and dial wheels. Your child can record the daily temperature, weather status (sunny, rainy, cloudy, windy, snow), days of the week, and calendar dates. It serves as a beautiful interactive morning routine helper that children look forward to completing.",
    ageGroup: "3-5",
    rating: 4.9,
    reviewsCount: 63,
    images: [svgs.weather1, svgs.weather2],
    stockLevel: 19,
    materials: "Premium Poplar Plywood, metal rivets, non-toxic colors",
    dimensions: "35cm W x 35cm H x 1.5cm D.",
    features: [
      "Features sliding pointers for seasons, calendar, and temperature gauges",
      "Rotating clock dial with moving wooden hands to practice time-reading",
      "Mountable keyholes on the back to hang as functional playroom art",
      "Teaches time, weather tracking, and chronological awareness"
    ],
    reviews: [],
    isNewArrival: true
  },
  {
    id: "prod-6",
    slug: "linen-play-romper",
    name: "Organic Linen Play Romper",
    category: "Clothing",
    price: 42,
    description: "A super-breathable, organic linen romper featuring adjustable wood-button straps and bottom snaps for easy changes.",
    longDescription: "Playtime is comfortable and elegant with our 100% Organic French Linen Romper. Ideal for warm weather layering, this unisex piece grows with your child thanks to dual-tier button slots. Sourced from organic flax, our linen is pre-washed for ultimate initial softness and only gets softer with each tumble dry.",
    ageGroup: "0-2",
    rating: 4.6,
    reviewsCount: 42,
    images: [svgs.romper1, svgs.romper2],
    colors: [
      { name: "Peach", hex: "#F7D1CD" },
      { name: "Sage", hex: "#81B29A" },
      { name: "Cream", hex: "#FAF9F5" }
    ],
    sizes: ["3-6 Months", "6-12 Months", "12-18 Months", "18-24 Months"],
    stockLevel: 12,
    materials: "100% Certified Organic French Flax Linen",
    dimensions: "Sizes accommodate standard height brackets (60cm - 92cm).",
    features: [
      "Ultra-breathable weave ideal for sensitive baby skins",
      "Reinforced heavy-duty metal button snaps for quick diaper checks",
      "Coconut shell button closures on the shoulders",
      "Ethically tailored in a family-owned Portuguese atelier"
    ],
    reviews: [
      {
        id: "rev-6-1",
        author: "Sophia L.",
        rating: 5,
        date: "2026-04-14",
        comment: "Unbelievable quality! The fabric is soft and thick, not thin like cheap linen. It washes beautifully and looks so vintage-chic.",
        verified: true
      }
    ],
    isNewArrival: false
  },
  {
    id: "prod-7",
    slug: "pomy-montessori-starter-kit",
    name: "Pomy Starter Montessori Bundle",
    category: "Learning Kits",
    price: 110,
    originalPrice: 130,
    description: "The ultimate developmental box containing wooden blocks, threading geometric shapes, and a parent study guide.",
    longDescription: "Our Starter Montessori Box takes the guesswork out of developmental parenting. Created for ages 1-3, this collection pairs our top-selling organic stacking blocks with specialized threading shapes (lacing kit) and our printed parenting guide. Curated by pediatric therapists to target motor sequences, spatial skills, and color categorization.",
    ageGroup: "0-2",
    rating: 4.95,
    reviewsCount: 38,
    images: [svgs.bundle1, svgs.blocks1],
    stockLevel: 5,
    materials: "Birch Wood, Organic Linen Canvas, Recycled Board",
    dimensions: "Box size: 40cm x 30cm x 15cm. Weight: 2.2 kg.",
    features: [
      "Includes Wood Blocks (16 Pcs) + Geometry Threading Shapes + Cord",
      "Includes a 48-page Parent Guidebook filled with screen-free play ideas",
      "Comes shipped in a fully compostable premium gift chest",
      "Saves over $20 compared to purchasing kits individually"
    ],
    reviews: [],
    isBestSeller: true
  },
  {
    id: "prod-8",
    slug: "organic-wax-crayons",
    name: "Organic Honeycomb Wax Crayons",
    category: "Stationery",
    price: 15,
    description: "An ergonomic set of 8 beeswax crayons in custom hexagonal shapes designed for comfortable grip by small children.",
    longDescription: "Traditional stick crayons easily break and strain toddler fingers. Pomy Honeycomb Crayons feature a stout, double-ended hexagonal form that is nearly impossible to snap and naturally fits child power grasps. Crafted from raw Swedish beeswax and natural mineral clays, they smell wonderful and are completely safe if accidental biting occurs.",
    ageGroup: "3-5",
    rating: 4.8,
    reviewsCount: 31,
    images: [svgs.crayons1, svgs.blocks2],
    stockLevel: 0,
    materials: "Pure Organic Beeswax, mineral colorants, carnauba vegetable wax",
    dimensions: "Each crayon is 4.5cm H x 3cm Diameter.",
    features: [
      "Ergonomic design encourages early tripod grip transitions",
      "Vibrant laydown colors that wash easily from walls and fabrics",
      "100% natural, non-petroleum based formulation",
      "Delicately scented with organic honey aromas"
    ],
    reviews: [],
    isNewArrival: false
  }
];

export const mockBlogPosts: BlogPost[] = [
  {
    id: "blog-1",
    slug: "introducing-montessori-at-home",
    title: "Introducing Montessori Principles to Your Toddler's Playroom",
    excerpt: "How to set up a calm, inviting, and highly independent learning space for children aged 1-4 using simple zoning rules.",
    content: "Setting up a Montessori environment at home doesn't require purchasing expensive specialized shelving or purging all toys. Instead, it starts with a change of perspective: looking at the environment from your child's height.\n\n### 1. Declutter and Rotate\nIn a typical playroom, too many choices cause visual overwhelm and decision paralysis. Keep only 6-8 toys visible on low shelves. Rotate them weekly to spark renewed curiosity.\n\n### 2. Choose Soft, Natural Elements\nNatural materials like wood, wool, and linen offer rich sensory feedback. They also age beautifully, teaching children how to respect fragile objects. Pastel, warm white, and earthy colors foster calm exploration rather than hectic spikes of hyper-stimulation.\n\n### 3. Encourage Independence\nArrange toys in individual trays or canvas baskets. This makes cleanup logical: every item has its dedicated home. When a child can easily carry a tray to their rug and clean it up independently, they build profound self-confidence.",
    category: "Montessori",
    readTime: "5 min read",
    date: "June 24, 2026",
    image: svgs.blog1,
    author: {
      name: "Dr. Clara Winters",
      role: "Pediatric Therapist & Montessori Educator",
      avatar: svgs.avatar1
    }
  },
  {
    id: "blog-2",
    slug: "benefits-of-tactile-learning",
    title: "Why Tactile Play Trumps Digital Screens for Early Development",
    excerpt: "New pediatric research shows wood, textures, and physical puzzles build neural connections that tablets simply cannot copy.",
    content: "In a world of pixel screens, the tactile feedback of building blocks, clay, and puzzles remains irreplaceable for cognitive architecture.\n\nWhen a child handles a wooden stacking toy, their brain calculates weight, grain texture, balance point, and sound in real-time. This three-dimensional integration activates both hemispheres, promoting logical problem-solving and motor pathways. Modern screens limit coordinates to a flat glass surface, offering no tactile feedback to guide physical grasp refinements. Consider swapping screen periods for 30 minutes of open-ended wood block stacking or paper crafts to notice improvements in attention spans and motor coordination.",
    category: "Learning",
    readTime: "4 min read",
    date: "May 18, 2026",
    image: svgs.blog2,
    author: {
      name: "Markus Vane",
      role: "Child Development Researcher",
      avatar: svgs.avatar2
    }
  }
];

export const mockPrintableActivities: PrintableActivity[] = [
  {
    id: "print-1",
    title: "Pomy's Forest Friends Coloring Booklet",
    description: "12 beautifully drawn minimalist illustrations of woodland creatures and matching name tracings to practice early letters.",
    ageGroup: "3-5 years",
    difficulty: "Easy",
    pages: 12,
    downloadUrl: "#download-forest-coloring",
    thumbnail: svgs.crayons1
  },
  {
    id: "print-2",
    title: "Celestial Memory Card Match Game",
    description: "Print, cut, and pair planet elements matching the Solar System puzzle. Great for visual memory and nomenclature practice.",
    ageGroup: "6-8 years",
    difficulty: "Medium",
    pages: 4,
    downloadUrl: "#download-solar-cards",
    thumbnail: svgs.puzzle1
  }
];

export const mockRecentPurchases = [
  { id: 1, name: "Charlotte", city: "Copenhagen", product: "Wooden Stacking Blocks", timeAgo: "2 minutes ago" },
  { id: 2, name: "Alexander", city: "Munich", product: "Solar System Puzzle", timeAgo: "15 minutes ago" },
  { id: 3, name: "Sophie", city: "Paris", product: "Little Explorer Canvas Backpack", timeAgo: "1 hour ago" },
  { id: 4, name: "Emily", city: "London", product: "Montessori Interactive Weather Station", timeAgo: "3 hours ago" }
];

export const mockFAQData = [
  {
    question: "What makes Pomy toys safe for babies?",
    answer: "Every wooden component is sculpted from certified sustainable beechwood or European maple, dried naturally, and hand-finished. We exclusively use water-based, solvent-free stains that are entirely food-safe. Our products undergo third-party lab testing and hold full EN71 and ASTM safety standard certifications."
  },
  {
    question: "How long does shipping take?",
    answer: "Standard shipping takes 2-4 business days within Western Europe, and 4-7 business days to North America. We dispatch all orders within 24 hours from our Copenhagen warehouse. Express options are available at checkout."
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day trial period. If you or your child are not fully satisfied, you can return items in their original packaging for a full refund. We provide free return shipping labels inside the account panel."
  },
  {
    question: "Are your printables free to distribute?",
    answer: "Yes, our digital parent resources and printable activity booklets are free to print for home use, kindergarten, and classroom settings. Commercial reproduction or resale is prohibited."
  }
];
