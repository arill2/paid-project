export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  frontImage: string;
  backImage?: string;
  sizes: string[];
  shopeeUrl: string;
  fabric: string;
  thickness: string;
  story: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "lovin-it-tee-186",
    name: "LOVIN IT TEE",
    price: 395000,
    description: "Made from 100% Cotton heavyweight 235 gsm, using screen printed in front and back. Pre-washed to minimize shrinkage",
    frontImage: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000",
    backImage: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000",
    sizes: ["S", "M", "L", "XL"],
    shopeeUrl: "https://shopee.co.id/livinmille",
    fabric: "100% Premium Heavy Cotton",
    thickness: "16s - 235gsm",
    story: "A visual representation of embracing the chaos of modern love. Every stitch is intentional."
  },
  {
    id: "dot-white-ls-tee",
    name: "DOT WHITE LS TEE",
    price: 525000,
    description: "Premium long sleeve tee with minimalist dot embroidery. Heavyweight cotton for premium feel.",
    frontImage: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000",
    backImage: "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=1000",
    sizes: ["S", "M", "L", "XL"],
    shopeeUrl: "https://shopee.co.id/livinmille",
    fabric: "100% Premium Heavy Cotton",
    thickness: "16s - 235gsm",
    story: "Simplicity at its finest. The minimalist dot represents the singular focus of our vision."
  },
  {
    id: "knock-red-tee",
    name: "KNOCK RED TEE",
    price: 395000,
    description: "Bold red tee featuring our signature knock fist graphic. Durable screen print.",
    frontImage: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000",
    sizes: ["S", "M", "L", "XL"],
    shopeeUrl: "https://shopee.co.id/livinmille",
    fabric: "100% Premium Heavy Cotton",
    thickness: "16s - 235gsm",
    story: "Breaking barriers. The knock graphic is a symbol of our persistent drive to push boundaries."
  },
  {
    id: "knock-black-tee",
    name: "KNOCK BLACK TEE",
    price: 395000,
    description: "Essential black edition of the knock graphic series.",
    frontImage: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1000",
    sizes: ["S", "M", "L", "XL"],
    shopeeUrl: "https://shopee.co.id/livinmille",
    fabric: "100% Premium Heavy Cotton",
    thickness: "16s - 235gsm",
    story: "The dark counterpart to our knock series. Silent but impactful."
  },
  {
    id: "flaw-white-tee",
    name: "FLAW WHITE TEE",
    price: 395000,
    description: "Minimalist white tee with aesthetic typography.",
    frontImage: "https://images.unsplash.com/photo-1554568218-0f1715e72253?q=80&w=1000",
    sizes: ["S", "M", "L", "XL"],
    shopeeUrl: "https://shopee.co.id/livinmille",
    fabric: "100% Premium Heavy Cotton",
    thickness: "16s - 235gsm",
    story: "Finding perfection in imperfections. A study of typographic balance."
  },
  {
    id: "eviction-blue-tee",
    name: "EVICTION BLUE TEE",
    price: 395000,
    description: "Electric blue tee with industrial design elements.",
    frontImage: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1000",
    sizes: ["S", "M", "L", "XL"],
    shopeeUrl: "https://shopee.co.id/livinmille",
    fabric: "100% Premium Heavy Cotton",
    thickness: "16s - 235gsm",
    story: "Inspired by urban brutalism and the cold industrial landscapes of the city."
  }
];

export const HERO_SLIDES = [
  {
    title: "TO COOL TO BE CARELESS",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600",
    cta: "SHOP NOW"
  },
  {
    title: "LIVING IN THE MOMENT",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1600",
    cta: "EXPLORE"
  },
  {
    title: "PREMIUM CRAFTSMANSHIP",
    image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1600",
    cta: "COLLECTION"
  }
];
