export type StockStatus = 'In stock' | 'Re-stocking soon' | 'Low stock' | 'Sold out';

export type Swatch = {
  label: string;
  color: string;
  soldOut?: boolean;
};

export type ProductItem = {
  id: string;
  title: string;
  brand: string;
  category: string;
  price: number;
  compareAt?: number;
  saveBadge?: string;
  rating: number;
  reviews: number;
  stock: StockStatus;
  image: string;
  swatches?: Swatch[];
};

export type FeaturedProductData = {
  id: string;
  title: string;
  brand: string;
  category: string;
  description: string;
  saveBadge?: string;
  rating: number;
  reviews: number;
  price: number;
  compareAt?: number;
  stock: StockStatus;
  images: string[];
  colors: Swatch[];
  sizes?: { label: string; soldOut?: boolean }[];
  showShopPay?: boolean;
};

export type NavColumn = {
  heading: string;
  links: { label: string; query: string }[];
};

export type NavMenuItem = {
  label: string;
  query: string;
  columns: NavColumn[];
};

export type HeroSlide = {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  target: string;
  image: string;
};

export type CollectionTile = {
  name: string;
  query: string;
  image: string;
};

export type BlogPost = {
  title: string;
  date: string;
  image: string;
  excerpt: string;
};

export const IMG = {
  heroSmart: 'https://images.pexels.com/photos/4065748/pexels-photo-4065748.jpeg?auto=compress&cs=tinysrgb&w=1600',
  heroEntertainment: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=1600',
  heroComputing: 'https://images.pexels.com/photos/13509190/pexels-photo-13509190.jpeg?auto=compress&cs=tinysrgb&w=1600',
  heroMobile: 'https://images.pexels.com/photos/11120516/pexels-photo-11120516.jpeg?auto=compress&cs=tinysrgb&w=1600',
  heroGaming: 'https://images.pexels.com/photos/14005916/pexels-photo-14005916.jpeg?auto=compress&cs=tinysrgb&w=1600',

  watch1: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800',
  watch2: 'https://images.pexels.com/photos/518419/pexels-photo-518419.jpeg?auto=compress&cs=tinysrgb&w=800',
  watch3: 'https://images.pexels.com/photos/12564670/pexels-photo-12564670.jpeg?auto=compress&cs=tinysrgb&w=800',
  watch4: 'https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg?auto=compress&cs=tinysrgb&w=800',
  watch5: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=800',
  watch6: 'https://images.pexels.com/photos/1682821/pexels-photo-1682821.jpeg?auto=compress&cs=tinysrgb&w=800',

  ring1: 'https://images.pexels.com/photos/691640/pexels-photo-691640.jpeg?auto=compress&cs=tinysrgb&w=800',
  ring2: 'https://images.pexels.com/photos/2735970/pexels-photo-2735970.jpeg?auto=compress&cs=tinysrgb&w=800',
  ring3: 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=800',

  projector1: 'https://images.pexels.com/photos/19374140/pexels-photo-19374140.jpeg?auto=compress&cs=tinysrgb&w=800',
  projector2: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=800',
  tablet: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=800',
  phoneCase: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800',
  powerBank: 'https://images.pexels.com/photos/4526407/pexels-photo-4526407.jpeg?auto=compress&cs=tinysrgb&w=800',

  bag1: 'https://images.pexels.com/photos/9138669/pexels-photo-9138669.jpeg?auto=compress&cs=tinysrgb&w=800',
  bag2: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800',
  bag3: 'https://images.pexels.com/photos/1545998/pexels-photo-1545998.jpeg?auto=compress&cs=tinysrgb&w=800',
  bag4: 'https://images.pexels.com/photos/3731256/pexels-photo-3731256.jpeg?auto=compress&cs=tinysrgb&w=800',

  camera1: 'https://images.pexels.com/photos/7989742/pexels-photo-7989742.jpeg?auto=compress&cs=tinysrgb&w=800',
  camera2: 'https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=800',
  camera3: 'https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=800',
  smartLight: 'https://images.pexels.com/photos/1036936/pexels-photo-1036936.jpeg?auto=compress&cs=tinysrgb&w=800',
  smartPlug: 'https://images.pexels.com/photos/392018/pexels-photo-392018.jpeg?auto=compress&cs=tinysrgb&w=800',

  audio1: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
  audio2: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=800',
  keyboard: 'https://images.pexels.com/photos/1772123/pexels-photo-1772123.jpeg?auto=compress&cs=tinysrgb&w=800',
  desk: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=800',
};

export const dummyContact = {
  brandName: 'webkyro',
  phone: '+1 (555) 019-2834',
  phoneHref: 'tel:+15550192834',
  email: 'contact@webkyro.example',
  emailHref: 'mailto:contact@webkyro.example',
  address: '742 Demo Tech Avenue, Suite 404',
  location: 'Sample Innovation Park, Metro City 10001',
  hours: 'Mon - Fri, 9:00 AM - 6:00 PM',
  socials: [
    { name: 'Instagram', handle: '@webkyro.demo', href: 'https://example.com/instagram/webkyro' },
    { name: 'Facebook', handle: 'fb.com/webkyro.demo', href: 'https://example.com/facebook/webkyro' },
    { name: 'YouTube', handle: 'youtube.com/@webkyro', href: 'https://example.com/youtube/webkyro' },
    { name: 'X', handle: '@webkyro_demo', href: 'https://example.com/x/webkyro' },
  ],
};

export const navMenus: NavMenuItem[] = [
  {
    label: 'Smart Tech',
    query: 'Smart',
    columns: [
      {
        heading: 'Smart Watches & Fitness',
        links: [
          { label: 'Amazfit Smart Watches', query: 'Amazfit' },
          { label: 'North Edge Outdoor Watches', query: 'North Edge' },
          { label: 'COLMI Smart Rings', query: 'COLMI' },
          { label: 'Fitness Trackers', query: 'Fitness' },
        ],
      },
      {
        heading: 'Smart Watch Accessories',
        links: [
          { label: 'Silicone Sports Straps', query: 'Watch' },
          { label: 'Magnetic Charging Docks', query: 'Watch' },
          { label: 'Screen Protectors', query: 'Watch' },
        ],
      },
      {
        heading: 'Smart Home',
        links: [
          { label: 'AOSU Security Cameras', query: 'AOSU' },
          { label: 'Wireless Doorbells', query: 'Doorbell' },
          { label: 'Smart Lighting & Bulbs', query: 'Smart' },
          { label: 'Smart Plugs', query: 'Smart' },
        ],
      },
      {
        heading: 'Accessories',
        links: [
          { label: 'Smart Trackers', query: 'Tracker' },
          { label: 'Sensors & Hubs', query: 'Smart' },
          { label: 'Wall Mounts', query: 'AOSU' },
        ],
      },
    ],
  },
  {
    label: 'Entertainment',
    query: 'Projector',
    columns: [
      {
        heading: 'Earphones',
        links: [
          { label: 'True Wireless Earbuds', query: 'Earbuds' },
          { label: 'Open-Ear Sports Audio', query: 'Audio' },
          { label: 'Noise Cancelling Earphones', query: 'Audio' },
        ],
      },
      {
        heading: 'Headphones',
        links: [
          { label: 'Over-Ear Wireless', query: 'Headphones' },
          { label: 'Studio Monitors', query: 'Headphones' },
          { label: 'Kids Headphones', query: 'Headphones' },
        ],
      },
      {
        heading: 'Audio & Vision',
        links: [
          { label: 'Magcubic Mini Projectors', query: 'Magcubic' },
          { label: 'Portable Projectors', query: 'Projector' },
          { label: 'Projection Screens', query: 'Projector' },
        ],
      },
      {
        heading: 'Cables',
        links: [
          { label: 'HDMI 2.1 Cables', query: 'Projector' },
          { label: '3.5mm Aux Cables', query: 'Audio' },
        ],
      },
      {
        heading: 'Accessories',
        links: [
          { label: 'Projector Tripods', query: 'Projector' },
          { label: 'Carry Cases', query: 'Backpack' },
        ],
      },
    ],
  },
  {
    label: 'Computing',
    query: 'Laptop',
    columns: [
      {
        heading: 'Hardware',
        links: [
          { label: 'Android Tablets', query: 'Tablet' },
          { label: 'Mechanical Keyboards', query: 'Keyboard' },
          { label: 'USB-C Hubs & Docks', query: 'Hub' },
        ],
      },
      {
        heading: 'Storage',
        links: [
          { label: 'Portable SSDs', query: 'SSD' },
          { label: 'MicroSD Cards', query: 'Storage' },
        ],
      },
      {
        heading: 'Gaming',
        links: [
          { label: 'RGB Keyboards', query: 'Redragon' },
          { label: 'Precision Gaming Mice', query: 'Gaming' },
        ],
      },
      {
        heading: 'Cables',
        links: [
          { label: '100W USB-C Cables', query: 'Power' },
          { label: 'DisplayPort Adapters', query: 'Hub' },
        ],
      },
      {
        heading: 'Accessories',
        links: [
          { label: 'Bange Laptop Backpacks', query: 'Bange' },
          { label: 'Desk Mats & Stands', query: 'Laptop' },
        ],
      },
    ],
  },
  {
    label: 'Mobile',
    query: 'Mobile',
    columns: [
      {
        heading: 'Hardware',
        links: [
          { label: 'MagSafe Stands', query: 'Phone' },
          { label: 'Car Phone Mounts', query: 'Phone' },
        ],
      },
      {
        heading: 'Cases & Protection',
        links: [
          { label: 'Shockproof Cases', query: 'Phone' },
          { label: 'Tempered Glass', query: 'Phone' },
        ],
      },
      {
        heading: 'Power',
        links: [
          { label: '65W Fast Power Banks', query: 'Power' },
          { label: 'GaN Wall Chargers', query: 'Power' },
          { label: 'Wireless Charging Pads', query: 'Power' },
        ],
      },
      {
        heading: 'Cables',
        links: [
          { label: 'Braided USB-C Leads', query: 'Power' },
          { label: 'Lightning Fast Leads', query: 'Power' },
        ],
      },
      {
        heading: 'Accessories',
        links: [
          { label: 'Travel Organisers', query: 'Bange' },
          { label: 'Bluetooth Trackers', query: 'Smart' },
        ],
      },
    ],
  },
  {
    label: 'Gaming',
    query: 'Gaming',
    columns: [
      {
        heading: 'Hardware',
        links: [
          { label: 'Mechanical Keyboards', query: 'Keyboard' },
          { label: 'Wireless Controllers', query: 'Gaming' },
        ],
      },
      {
        heading: 'Audio',
        links: [
          { label: '7.1 Gaming Headsets', query: 'Headphones' },
          { label: 'Low-Latency Earbuds', query: 'Audio' },
        ],
      },
      {
        heading: 'Cables',
        links: [
          { label: 'Coiled Aviator Cables', query: 'Keyboard' },
          { label: 'High-Speed HDMI', query: 'Projector' },
        ],
      },
      {
        heading: 'Accessories',
        links: [
          { label: 'XXL Mouse Pads', query: 'Gaming' },
          { label: 'Headset Stands', query: 'Gaming' },
        ],
      },
      {
        heading: 'Redragon Gaming',
        links: [
          { label: 'Redragon Keyboards', query: 'Redragon' },
          { label: 'Redragon Bundles', query: 'Gaming' },
        ],
      },
    ],
  },
];

export const heroSlides: HeroSlide[] = [
  {
    id: 'smart-tech',
    title: 'Upgrade Your Life with the Latest Smart Tech',
    subtitle: 'Discover smart watches, fitness rings, and connected home security built for effortless daily routines.',
    cta: 'Shop Smart Tech',
    target: '#amazfit-showcase',
    image: IMG.heroSmart,
  },
  {
    id: 'entertainment',
    title: 'Unbeatable Entertainment Tech for Every Lifestyle',
    subtitle: 'Bring cinema-scale visuals and crisp wireless sound into your living room or anywhere on the go.',
    cta: 'Shop Entertainment',
    target: '#magcubic-showcase',
    image: IMG.heroEntertainment,
  },
  {
    id: 'computing',
    title: 'Transform Your Workspace with Cutting-Edge Tech',
    subtitle: 'Equip your desk and commute with ergonomic keyboards, fast hubs, and structured travel packs.',
    cta: 'Shop Computing',
    target: '#bange-showcase',
    image: IMG.heroComputing,
  },
  {
    id: 'mobile',
    title: 'Must-Have Mobile Tech & Gadgets for Life on the Go',
    subtitle: 'Keep every device topped up with compact GaN chargers, high-capacity power banks, and protective gear.',
    cta: 'Shop Mobile',
    target: '#popular-collections',
    image: IMG.heroMobile,
  },
  {
    id: 'gaming',
    title: 'Level Up Your Play with High-Performance Gaming Tech',
    subtitle: 'Responsive switches, precision sensors, and immersive audio engineered for competitive sessions.',
    cta: 'Shop Gaming',
    target: '#north-edge-showcase',
    image: IMG.heroGaming,
  },
];

export const popularCollections: CollectionTile[] = [
  { name: 'Home Cinema Projectors', query: 'Projector', image: '/collections/projector.jpg' },
  { name: 'Android Tablets', query: 'Tablet', image: '/collections/tablet.jpg' },
  { name: 'Smart Watches', query: 'Watch', image: '/collections/smartwatch.jpg' },
  { name: 'Phone Cases', query: 'Phone', image: '/collections/phonecase.jpg' },
  { name: 'Business Backpacks & Bags', query: 'Bange', image: '/collections/backpack.jpg' },
  { name: 'Power Banks', query: 'Power', image: '/collections/powerbank.jpg' },
];

export const smartHomeCollections: CollectionTile[] = [
  { name: 'Smart Cameras', query: 'AOSU', image: IMG.camera1 },
  { name: 'Smart Doorbells', query: 'Doorbell', image: IMG.camera2 },
  { name: 'Smart Lighting', query: 'Smart', image: IMG.smartLight },
  { name: 'Smart Plugs', query: 'Smart', image: IMG.smartPlug },
  { name: 'Smart Trackers', query: 'Ring', image: IMG.ring1 },
  { name: 'Smart Light Bulbs', query: 'Smart', image: IMG.camera3 },
];

export const amazfitFeatured: FeaturedProductData = {
  id: 'amazfit-gts-4-mini',
  title: 'AMAZFIT GTS 4 Mini Smart Watch',
  brand: 'Amazfit',
  category: 'Smart Watches',
  description:
    'Ultra-slim 1.65" AMOLED smartwatch with 5 satellite positioning systems, 120+ sports modes, 24H heart rate & SpO2 monitoring, and up to 15 days of battery life.',
  saveBadge: 'Save 17%',
  rating: 5,
  reviews: 36,
  price: 74.99,
  compareAt: 89.99,
  stock: 'Sold out',
  images: [IMG.watch1, IMG.watch2, IMG.watch3, IMG.watch4],
  colors: [
    { label: 'Midnight Black', color: '#1b1d24', soldOut: true },
    { label: 'Flamingo Pink', color: '#e89aa8', soldOut: true },
    { label: 'Mint Blue', color: '#6fc3c7', soldOut: true },
    { label: 'Moonlight White', color: '#eceef1', soldOut: true },
  ],
  showShopPay: false,
};

export const amazfitCarousel: ProductItem[] = [
  {
    id: 'amazfit-active-2',
    title: 'Amazfit Active 2 Smart Watch 44mm AMOLED',
    brand: 'Amazfit',
    category: 'Smart Watches',
    price: 79.99,
    compareAt: 99.99,
    saveBadge: 'Save 20%',
    rating: 5,
    reviews: 28,
    stock: 'In stock',
    image: IMG.watch2,
    swatches: [
      { label: 'Black', color: '#1a1c22' },
      { label: 'Silver', color: '#cfd5dc' },
    ],
  },
  {
    id: 'amazfit-bip-5',
    title: 'Amazfit Bip 5 Smart Watch 1.91" Display',
    brand: 'Amazfit',
    category: 'Smart Watches',
    price: 64.99,
    compareAt: 79.99,
    saveBadge: 'Save 19%',
    rating: 5,
    reviews: 19,
    stock: 'In stock',
    image: IMG.watch3,
    swatches: [
      { label: 'Soft Black', color: '#22242a' },
      { label: 'Cream White', color: '#eae6dc' },
      { label: 'Pastel Pink', color: '#e7b3bd' },
    ],
  },
  {
    id: 'amazfit-gtr-3-pro',
    title: 'Amazfit GTR 3 Pro Classic Edition Watch',
    brand: 'Amazfit',
    category: 'Smart Watches',
    price: 119.99,
    compareAt: 149.99,
    saveBadge: 'Save 20%',
    rating: 5,
    reviews: 41,
    stock: 'Re-stocking soon',
    image: IMG.watch4,
    swatches: [
      { label: 'Brown Leather', color: '#7a4b2b' },
      { label: 'Infinite Black', color: '#1b1b1d' },
    ],
  },
  {
    id: 'amazfit-t-rex-2',
    title: 'Amazfit T-Rex 2 Rugged GPS Outdoor Watch',
    brand: 'Amazfit',
    category: 'Smart Watches',
    price: 139.99,
    compareAt: 169.99,
    saveBadge: 'Save 18%',
    rating: 5,
    reviews: 22,
    stock: 'In stock',
    image: IMG.watch5,
    swatches: [
      { label: 'Astro Black', color: '#232629' },
      { label: 'Wild Green', color: '#475948' },
    ],
  },
  {
    id: 'amazfit-band-7',
    title: 'Amazfit Band 7 Fitness & Sleep Tracker',
    brand: 'Amazfit',
    category: 'Smart Watches',
    price: 39.99,
    compareAt: 49.99,
    saveBadge: 'Save 20%',
    rating: 4,
    reviews: 15,
    stock: 'In stock',
    image: IMG.watch6,
    swatches: [
      { label: 'Black', color: '#191a1d' },
      { label: 'Beige', color: '#d7cdb8' },
    ],
  },
  {
    id: 'amazfit-cheetah',
    title: 'Amazfit Cheetah Round GPS Running Watch',
    brand: 'Amazfit',
    category: 'Smart Watches',
    price: 149.99,
    rating: 0,
    reviews: 0,
    stock: 'Sold out',
    image: IMG.watch1,
    swatches: [{ label: 'Speedster Grey', color: '#7a828c', soldOut: true }],
  },
  {
    id: 'amazfit-balance',
    title: 'Amazfit Balance AI Wellness Smart Watch',
    brand: 'Amazfit',
    category: 'Smart Watches',
    price: 159.99,
    compareAt: 189.99,
    saveBadge: 'Save 16%',
    rating: 5,
    reviews: 12,
    stock: 'In stock',
    image: IMG.watch2,
    swatches: [
      { label: 'Sunset Grey', color: '#8f969e' },
      { label: 'Midnight', color: '#1b202b' },
    ],
  },
];

export const colmiFeatured: FeaturedProductData = {
  id: 'colmi-r09-smart-ring',
  title: 'COLMI R09 Smart Ring with Charging Case',
  brand: 'COLMI',
  category: 'Smart Rings',
  description:
    'Lightweight titanium-alloy health ring tracking continuous heart rate, blood oxygen, sleep stages, and daily activity — bundled with a pocket USB-C charging case.',
  rating: 5,
  reviews: 18,
  price: 39.99,
  stock: 'In stock',
  images: [IMG.ring1, IMG.ring2, IMG.ring3],
  colors: [
    { label: 'Obsidian Black', color: '#1c1e22' },
    { label: 'Champagne Gold', color: '#d4af5e' },
    { label: 'Titanium Silver', color: '#b7bdc6' },
  ],
  sizes: [
    { label: '8' },
    { label: '9' },
    { label: '10' },
    { label: '11' },
    { label: '12' },
    { label: '13', soldOut: true },
  ],
  showShopPay: true,
};

export const colmiCarousel: ProductItem[] = [
  {
    id: 'colmi-r02',
    title: 'COLMI R02 Stainless Steel Smart Ring',
    brand: 'COLMI',
    category: 'Smart Rings',
    price: 29.99,
    compareAt: 39.99,
    saveBadge: 'Save 25%',
    rating: 5,
    reviews: 31,
    stock: 'In stock',
    image: IMG.ring2,
    swatches: [
      { label: 'Black', color: '#1f2126' },
      { label: 'Gold', color: '#d5b265' },
    ],
  },
  {
    id: 'colmi-r06',
    title: 'COLMI R06 Ultra-Thin Sleep Tracker Ring',
    brand: 'COLMI',
    category: 'Smart Rings',
    price: 34.99,
    compareAt: 44.99,
    saveBadge: 'Save 22%',
    rating: 4,
    reviews: 14,
    stock: 'In stock',
    image: IMG.ring3,
    swatches: [
      { label: 'Silver', color: '#c4c9d0' },
      { label: 'Black', color: '#181a1f' },
    ],
  },
  {
    id: 'colmi-r10',
    title: 'COLMI R10 Titanium Fitness Smart Ring',
    brand: 'COLMI',
    category: 'Smart Rings',
    price: 44.99,
    rating: 5,
    reviews: 9,
    stock: 'In stock',
    image: IMG.ring1,
    swatches: [
      { label: 'Rose Gold', color: '#d9a192' },
      { label: 'Space Grey', color: '#5c646d' },
    ],
  },
  {
    id: 'colmi-p71',
    title: 'COLMI P71 Bluetooth Calling Smart Watch',
    brand: 'COLMI',
    category: 'Smart Watches',
    price: 27.99,
    compareAt: 34.99,
    saveBadge: 'Save 20%',
    rating: 5,
    reviews: 24,
    stock: 'In stock',
    image: IMG.watch6,
    swatches: [
      { label: 'Black', color: '#191a1d' },
      { label: 'Blue', color: '#2b5797' },
    ],
  },
  {
    id: 'colmi-c81',
    title: 'COLMI C81 AMOLED Always-On Display Watch',
    brand: 'COLMI',
    category: 'Smart Watches',
    price: 39.99,
    compareAt: 49.99,
    saveBadge: 'Save 20%',
    rating: 4,
    reviews: 11,
    stock: 'Re-stocking soon',
    image: IMG.watch4,
    swatches: [
      { label: 'Gold', color: '#cfae6a' },
      { label: 'Black', color: '#202226' },
    ],
  },
  {
    id: 'colmi-m42',
    title: 'COLMI M42 Rugged Tactical Smart Watch',
    brand: 'COLMI',
    category: 'Smart Watches',
    price: 42.99,
    rating: 5,
    reviews: 7,
    stock: 'In stock',
    image: IMG.watch5,
    swatches: [
      { label: 'Army Green', color: '#4a5d45' },
      { label: 'Graphite', color: '#2f343a' },
    ],
  },
];

export const aosuFeatured: FeaturedProductData = {
  id: 'aosu-5mp-doorbell',
  title: 'AOSU 5MP Rechargeable Wireless Doorbell Camera',
  brand: 'AOSU',
  category: 'Smart Home',
  description:
    'Crystal-clear 5MP ultra-HD head-to-toe viewing angle with zero monthly fees, smart human detection alerts, two-way talk, and included HomeBase chime.',
  saveBadge: 'Save 20%',
  rating: 5,
  reviews: 26,
  price: 79.99,
  compareAt: 99.99,
  stock: 'In stock',
  images: [IMG.camera2, IMG.camera1, IMG.camera3],
  colors: [
    { label: 'Arctic White', color: '#eef1f4' },
    { label: 'Matte Black', color: '#212428' },
  ],
  showShopPay: true,
};

export const aosuCarousel: ProductItem[] = [
  {
    id: 'aosu-solar-cam',
    title: 'AOSU 2K Solar Outdoor Security Camera',
    brand: 'AOSU',
    category: 'Smart Home',
    price: 89.99,
    compareAt: 109.99,
    saveBadge: 'Save 18%',
    rating: 5,
    reviews: 19,
    stock: 'In stock',
    image: IMG.camera1,
    swatches: [{ label: 'White', color: '#f1f3f5' }],
  },
  {
    id: 'aosu-ptz-cam',
    title: 'AOSU 3K 360° Pan & Tilt Outdoor Camera',
    brand: 'AOSU',
    category: 'Smart Home',
    price: 74.99,
    compareAt: 89.99,
    saveBadge: 'Save 17%',
    rating: 5,
    reviews: 15,
    stock: 'In stock',
    image: IMG.camera3,
    swatches: [{ label: 'White', color: '#f1f3f5' }],
  },
  {
    id: 'aosu-floodlight',
    title: 'AOSU Floodlight Cam Pro 3K Dual Lens',
    brand: 'AOSU',
    category: 'Smart Home',
    price: 129.99,
    compareAt: 159.99,
    saveBadge: 'Save 19%',
    rating: 4,
    reviews: 8,
    stock: 'In stock',
    image: IMG.camera2,
    swatches: [
      { label: 'White', color: '#f1f3f5' },
      { label: 'Black', color: '#1d1f22' },
    ],
  },
  {
    id: 'aosu-indoor-c2',
    title: 'AOSU 2K Indoor Pet & Baby Monitor Cam',
    brand: 'AOSU',
    category: 'Smart Home',
    price: 34.99,
    compareAt: 44.99,
    saveBadge: 'Save 22%',
    rating: 5,
    reviews: 33,
    stock: 'In stock',
    image: IMG.camera1,
    swatches: [{ label: 'White', color: '#f1f3f5' }],
  },
  {
    id: 'aosu-4cam-kit',
    title: 'AOSU 4-Camera Wireless HomeBase Security Kit',
    brand: 'AOSU',
    category: 'Smart Home',
    price: 259.99,
    compareAt: 319.99,
    saveBadge: 'Save 19%',
    rating: 5,
    reviews: 11,
    stock: 'Low stock',
    image: IMG.camera3,
    swatches: [{ label: 'White', color: '#f1f3f5' }],
  },
  {
    id: 'aosu-chime-extra',
    title: 'AOSU Wireless Plug-In Indoor Chime Extender',
    brand: 'AOSU',
    category: 'Smart Home',
    price: 22.99,
    rating: 4,
    reviews: 6,
    stock: 'In stock',
    image: IMG.smartPlug,
    swatches: [{ label: 'White', color: '#f1f3f5' }],
  },
];

export const bangeFeatured: FeaturedProductData = {
  id: 'bange-bg-2888',
  title: 'BANGE BG-2888 Professional Laptop Bag & Travel Backpack',
  brand: 'Bange',
  category: 'Business Backpacks & Bags',
  description:
    'Water-repellent ballistic nylon travel pack featuring a padded 17" laptop sleeve, built-in USB pass-through port, hidden anti-theft pocket, and luggage strap.',
  saveBadge: 'Save 16%',
  rating: 5,
  reviews: 14,
  price: 40.99,
  compareAt: 48.99,
  stock: 'In stock',
  images: [IMG.bag1, IMG.bag2, IMG.bag3, IMG.bag4],
  colors: [
    { label: 'Jet Black', color: '#1b1d21' },
    { label: 'Charcoal Grey', color: '#5b616a' },
    { label: 'Deep Navy', color: '#1e2d7d' },
  ],
  sizes: [{ label: '30x43x12cm' }],
  showShopPay: true,
};

export const bangeCarousel: ProductItem[] = [
  {
    id: 'bange-bg-1908',
    title: 'BANGE BG-1908 Expandable Weekender Backpack',
    brand: 'Bange',
    category: 'Business Backpacks & Bags',
    price: 54.99,
    compareAt: 64.99,
    saveBadge: 'Save 15%',
    rating: 5,
    reviews: 21,
    stock: 'In stock',
    image: IMG.bag2,
    swatches: [
      { label: 'Black', color: '#1b1d21' },
      { label: 'Slate', color: '#616872' },
    ],
  },
  {
    id: 'bange-bg-7216',
    title: 'BANGE BG-7216 Hard-Shell Anti-Theft Pack',
    brand: 'Bange',
    category: 'Business Backpacks & Bags',
    price: 47.99,
    compareAt: 56.99,
    saveBadge: 'Save 16%',
    rating: 5,
    reviews: 17,
    stock: 'In stock',
    image: IMG.bag3,
    swatches: [{ label: 'Carbon Black', color: '#1d2024' }],
  },
  {
    id: 'bange-bg-22085',
    title: 'BANGE BG-22085 Waterproof Crossbody Sling Bag',
    brand: 'Bange',
    category: 'Business Backpacks & Bags',
    price: 26.99,
    compareAt: 32.99,
    saveBadge: 'Save 18%',
    rating: 5,
    reviews: 29,
    stock: 'In stock',
    image: IMG.bag4,
    swatches: [
      { label: 'Black', color: '#18191b' },
      { label: 'Camo Grey', color: '#53585f' },
    ],
  },
  {
    id: 'bange-bg-1921',
    title: 'BANGE BG-1921 Slim 15.6" Business Commuter Bag',
    brand: 'Bange',
    category: 'Business Backpacks & Bags',
    price: 37.99,
    compareAt: 44.99,
    saveBadge: 'Save 16%',
    rating: 4,
    reviews: 13,
    stock: 'In stock',
    image: IMG.bag1,
    swatches: [
      { label: 'Black', color: '#1b1d21' },
      { label: 'Navy', color: '#1e2d7d' },
    ],
  },
  {
    id: 'bange-bg-7082',
    title: 'BANGE BG-7082 Cabin Carry-On 35L Travel Bag',
    brand: 'Bange',
    category: 'Business Backpacks & Bags',
    price: 62.99,
    compareAt: 74.99,
    saveBadge: 'Save 16%',
    rating: 5,
    reviews: 10,
    stock: 'Re-stocking soon',
    image: IMG.bag2,
    swatches: [{ label: 'Black', color: '#1b1d21' }],
  },
  {
    id: 'bange-bg-7566',
    title: 'BANGE BG-7566 Tech Accessory Organiser Pouch',
    brand: 'Bange',
    category: 'Business Backpacks & Bags',
    price: 18.99,
    rating: 5,
    reviews: 23,
    stock: 'In stock',
    image: IMG.bag3,
    swatches: [
      { label: 'Black', color: '#1b1d21' },
      { label: 'Grey', color: '#787e87' },
    ],
  },
];

export const northEdgeFeatured: FeaturedProductData = {
  id: 'north-edge-alps',
  title: 'NORTH EDGE Alps Carbon Fibre Smart Watch',
  brand: 'North Edge',
  category: 'Smart Watches',
  description:
    'Forged carbon fibre composite case built for trail, gym, and everyday wear — 50M water resistance, altimeter/barometer modes, and luminous chronograph dial.',
  saveBadge: 'Save 11%',
  rating: 5,
  reviews: 18,
  price: 39.99,
  compareAt: 44.99,
  stock: 'In stock',
  images: [IMG.watch5, IMG.watch3, IMG.watch4],
  colors: [
    { label: 'Carbon Black', color: '#191b1f' },
    { label: 'Alpine Orange', color: '#e66324' },
    { label: 'Olive Tactical', color: '#4d5d46' },
  ],
  showShopPay: true,
};

export const northEdgeCarousel: ProductItem[] = [
  {
    id: 'ne-mars',
    title: 'NORTH EDGE Mars Pro Carbon Digital Watch',
    brand: 'North Edge',
    category: 'Smart Watches',
    price: 34.99,
    compareAt: 42.99,
    saveBadge: 'Save 19%',
    rating: 5,
    reviews: 22,
    stock: 'In stock',
    image: IMG.watch3,
    swatches: [
      { label: 'Black', color: '#191b1f' },
      { label: 'Green', color: '#415543' },
    ],
  },
  {
    id: 'ne-apache',
    title: 'NORTH EDGE Apache-46 Compass & Altimeter Watch',
    brand: 'North Edge',
    category: 'Smart Watches',
    price: 44.99,
    compareAt: 54.99,
    saveBadge: 'Save 18%',
    rating: 5,
    reviews: 16,
    stock: 'In stock',
    image: IMG.watch4,
    swatches: [{ label: 'Stealth Black', color: '#1d1f23' }],
  },
  {
    id: 'ne-evoque',
    title: 'NORTH EDGE Evoque Solar Titanium Chronograph',
    brand: 'North Edge',
    category: 'Smart Watches',
    price: 79.99,
    compareAt: 94.99,
    saveBadge: 'Save 16%',
    rating: 5,
    reviews: 9,
    stock: 'In stock',
    image: IMG.watch2,
    swatches: [
      { label: 'Silver Blue', color: '#274472' },
      { label: 'Black', color: '#1a1b1f' },
    ],
  },
  {
    id: 'ne-cross-fit',
    title: 'NORTH EDGE Cross Fit 3 GPS Multi-Sport Watch',
    brand: 'North Edge',
    category: 'Smart Watches',
    price: 59.99,
    compareAt: 69.99,
    saveBadge: 'Save 14%',
    rating: 4,
    reviews: 14,
    stock: 'In stock',
    image: IMG.watch1,
    swatches: [{ label: 'Black Red', color: '#b52a2a' }],
  },
  {
    id: 'ne-gavia',
    title: 'NORTH EDGE Gavia 200M Diver Stainless Watch',
    brand: 'North Edge',
    category: 'Smart Watches',
    price: 69.99,
    rating: 5,
    reviews: 11,
    stock: 'Re-stocking soon',
    image: IMG.watch6,
    swatches: [{ label: 'Steel', color: '#aeb5bd' }],
  },
  {
    id: 'ne-x-trek',
    title: 'NORTH EDGE X-Trek 5 GPS Trail Smart Watch',
    brand: 'North Edge',
    category: 'Smart Watches',
    price: 84.99,
    compareAt: 99.99,
    saveBadge: 'Save 15%',
    rating: 5,
    reviews: 7,
    stock: 'In stock',
    image: IMG.watch5,
    swatches: [{ label: 'Carbon', color: '#24272c' }],
  },
];

export const magcubicCarousel: ProductItem[] = [
  {
    id: 'magcubic-hy320',
    title: 'Magcubic HY320 Native 1080P Smart Mini Projector',
    brand: 'Magcubic',
    category: 'Home Cinema Projectors',
    price: 49.99,
    compareAt: 59.99,
    saveBadge: 'Save 17%',
    rating: 5,
    reviews: 44,
    stock: 'In stock',
    image: IMG.projector1,
    swatches: [
      { label: 'Black', color: '#1c1e22' },
      { label: 'White', color: '#eceff2' },
    ],
  },
  {
    id: 'magcubic-hy300-pro',
    title: 'Magcubic HY300 Pro Portable WiFi 6 Projector',
    brand: 'Magcubic',
    category: 'Home Cinema Projectors',
    price: 39.99,
    compareAt: 49.99,
    saveBadge: 'Save 20%',
    rating: 5,
    reviews: 52,
    stock: 'In stock',
    image: IMG.projector2,
    swatches: [{ label: 'White', color: '#eff2f5' }],
  },
  {
    id: 'magcubic-hy350',
    title: 'Magcubic HY350 Auto-Focus 580 ANSI Projector',
    brand: 'Magcubic',
    category: 'Home Cinema Projectors',
    price: 79.99,
    compareAt: 99.99,
    saveBadge: 'Save 20%',
    rating: 5,
    reviews: 19,
    stock: 'In stock',
    image: IMG.projector1,
    swatches: [{ label: 'Slate Black', color: '#242933' }],
  },
  {
    id: 'magcubic-l018',
    title: 'Magcubic L018 Gimbal Stand Cinema Projector',
    brand: 'Magcubic',
    category: 'Home Cinema Projectors',
    price: 69.99,
    compareAt: 84.99,
    saveBadge: 'Save 18%',
    rating: 4,
    reviews: 12,
    stock: 'In stock',
    image: IMG.projector2,
    swatches: [{ label: 'White', color: '#f1f3f5' }],
  },
  {
    id: 'magcubic-hy450',
    title: 'Magcubic HY450 Ultra-Short Throw 4K Projector',
    brand: 'Magcubic',
    category: 'Home Cinema Projectors',
    price: 119.99,
    compareAt: 149.99,
    saveBadge: 'Save 20%',
    rating: 5,
    reviews: 8,
    stock: 'Low stock',
    image: IMG.projector1,
    swatches: [{ label: 'Charcoal', color: '#333842' }],
  },
  {
    id: 'magcubic-screen',
    title: 'Magcubic 100" Anti-Crease Portable Cinema Screen',
    brand: 'Magcubic',
    category: 'Home Cinema Projectors',
    price: 24.99,
    rating: 5,
    reviews: 16,
    stock: 'In stock',
    image: IMG.projector2,
    swatches: [{ label: 'Matte White', color: '#f5f6f8' }],
  },
];

export const extraCatalogProducts: ProductItem[] = [
  {
    id: 'ugreen-fitbuds',
    title: 'UGREEN FitBuds Open-Ear Wireless Headphones',
    brand: 'UGREEN',
    category: 'Audio',
    price: 39.99,
    compareAt: 49.99,
    saveBadge: 'Save 20%',
    rating: 5,
    reviews: 14,
    stock: 'In stock',
    image: IMG.audio1,
    swatches: [{ label: 'Black', color: '#1b1c20' }],
  },
  {
    id: 'baseus-65w-bank',
    title: 'Baseus 65W 20000mAh Fast Charge Power Bank',
    brand: 'Baseus',
    category: 'Power Banks',
    price: 34.99,
    compareAt: 44.99,
    saveBadge: 'Save 22%',
    rating: 5,
    reviews: 36,
    stock: 'In stock',
    image: IMG.powerBank,
    swatches: [{ label: 'Space Black', color: '#1b1c20' }],
  },
  {
    id: 'redragon-k617',
    title: 'Redragon K617 Fizz 60% RGB Mechanical Keyboard',
    brand: 'Redragon',
    category: 'Gaming',
    price: 44.99,
    compareAt: 54.99,
    saveBadge: 'Save 18%',
    rating: 5,
    reviews: 21,
    stock: 'In stock',
    image: IMG.keyboard,
    swatches: [
      { label: 'Grey/White', color: '#d0d5dd' },
      { label: 'Black', color: '#191a1d' },
    ],
  },
  {
    id: 'teclast-t50',
    title: 'Teclast T50 Pro 11" 2K Android Tablet 256GB',
    brand: 'Teclast',
    category: 'Android Tablets',
    price: 149.99,
    compareAt: 179.99,
    saveBadge: 'Save 17%',
    rating: 5,
    reviews: 17,
    stock: 'In stock',
    image: IMG.tablet,
    swatches: [{ label: 'Space Grey', color: '#616873' }],
  },
];

export const blogPostsPrimary: BlogPost[] = [
  {
    title: 'Baseus Gadgets 2025: Latest Dash Cams, Headphones, Power Banks & Smart Home Tech',
    date: 'Nov 04, 2025',
    image: '/blog/headphones.jpg',
    excerpt:
      'Explore the newest Baseus lineup spanning active noise-cancelling headphones, 65W fast power banks, dash cams, and smart desk accessories.',
  },
  {
    title: 'Working from Home Office Gadgets & Tech 2025: Essential Kit for Productivity and Comfort',
    date: 'Oct 30, 2025',
    image: '/blog/laptop-extender.jpg',
    excerpt:
      'Upgrade your remote workflow with portable triple-screen laptop extenders, ergonomic keyboards, and clean USB-C charging hubs.',
  },
  {
    title: 'Ultimate Home Cinema Setup Guide 2025: Best Projectors & Sound Bars for a Big-Screen Experience',
    date: 'Sep 25, 2025',
    image: '/blog/projector-silver.jpg',
    excerpt:
      'Everything you need to know about ANSI lumens, auto-keystone setup, and wireless audio pairing for theatre-grade movie nights at home.',
  },
  {
    title: 'Open-Ear Headphones vs Wireless Earbuds: Best 2025 Audio Guide!',
    date: 'Sep 25, 2025',
    image: '/blog/open-ear-buds.svg',
    excerpt:
      'Comparing breathable open-ear hook comfort for running and commuting against noise-isolating in-ear wireless earbuds.',
  },
];

export const blogPostsReviews: BlogPost[] = [
  {
    title: 'Review: AOSU 5MP Wireless Doorbell Camera After 30 Days',
    date: 'Nov 18, 2025',
    image: '/collections/powerbank.jpg',
    excerpt: 'Head-to-toe framing, battery longevity, and zero-subscription local storage put to the everyday test.',
  },
  {
    title: 'Hands-On: BANGE BG-2888 Laptop Backpack for Daily Commutes',
    date: 'Nov 09, 2025',
    image: '/collections/backpack.jpg',
    excerpt: 'Testing weather resistance, laptop protection, and pocket organisation across a week of train and flight travel.',
  },
  {
    title: 'Magcubic HY320 Review: 1080P Big-Screen Value Tested',
    date: 'Oct 22, 2025',
    image: '/collections/projector.jpg',
    excerpt: 'Sharp native 1080P projection and 180-degree swivel flexibility at an unexpectedly accessible price point.',
  },
  {
    title: 'Smart Watch & Audio Desk Setup Guide for Everyday Work',
    date: 'Oct 08, 2025',
    image: '/collections/smartwatch.jpg',
    excerpt: 'Pairing all-day wearable health tracking with crisp wireless audio for focused coding, editing, and study sessions.',
  },
];

export const topBrands = [
  { name: 'BASEUS', bg: '#f5e400', color: '#111111', query: 'Baseus' },
  { name: 'amazfit', bg: '#2f1938', color: '#ffffff', query: 'Amazfit' },
  { name: 'UGREEN', bg: '#008c54', color: '#ffffff', query: 'UGREEN' },
  { name: 'picun', bg: '#dde800', color: '#111111', query: 'Audio' },
  { name: 'REDRAGON', bg: '#141414', color: '#e62429', query: 'Redragon' },
  { name: 'TECLAST', bg: '#f3701a', color: '#ffffff', query: 'Teclast' },
];

export const allSearchableProducts: ProductItem[] = [
  ...amazfitCarousel,
  ...colmiCarousel,
  ...aosuCarousel,
  ...bangeCarousel,
  ...northEdgeCarousel,
  ...magcubicCarousel,
  ...extraCatalogProducts,
];

export const allCollectionsDirectory: CollectionTile[] = [
  { name: '3 in 1 Charging Cables', query: 'Power', image: IMG.powerBank },
  { name: 'AirPod Cases', query: 'Audio', image: IMG.audio1 },
  { name: 'Amazfit Collection', query: 'Amazfit', image: IMG.watch2 },
  { name: 'Android Tablets', query: 'Tablet', image: '/collections/tablet.jpg' },
  { name: 'AOSU Range', query: 'AOSU', image: IMG.camera2 },
  { name: 'Smart Watch Straps', query: 'Watch', image: IMG.watch4 },
  { name: 'Audio Adapters', query: 'Audio', image: IMG.audio2 },
  { name: 'Audio Cables', query: 'Audio', image: IMG.audio1 },
  { name: 'Bange Business Backpacks', query: 'Bange', image: '/collections/backpack.jpg' },
  { name: 'Baseus Chargers & Earphones', query: 'Baseus', image: '/collections/powerbank.jpg' },
  { name: 'Bluetooth Trackers', query: 'Smart', image: IMG.ring1 },
  { name: 'Business Backpacks & Bags', query: 'Bange', image: IMG.bag2 },
  { name: 'Colmi Smart Rings Collection', query: 'COLMI', image: IMG.ring2 },
  { name: 'Desk Mats & Stands', query: 'Laptop', image: IMG.desk },
  { name: 'Desktop Charging Docks', query: 'Power', image: IMG.powerBank },
  { name: 'Gaming Earbuds', query: 'Audio', image: IMG.audio2 },
  { name: 'Gaming Headsets', query: 'Audio', image: IMG.audio1 },
  { name: 'Gaming Keyboards', query: 'Redragon', image: IMG.keyboard },
  { name: 'Gaming Mice & Accessories', query: 'Gaming', image: IMG.heroGaming },
  { name: 'Home Cinema Projectors', query: 'Magcubic', image: '/collections/projector.jpg' },
  { name: 'Laptop Travel Packs', query: 'Bange', image: IMG.bag3 },
  { name: 'Magcubic Projectors', query: 'Magcubic', image: IMG.projector1 },
  { name: 'Mobile Phone Cases', query: 'Phone', image: '/collections/phonecase.jpg' },
  { name: 'North Edge Smart Watches', query: 'North Edge', image: IMG.watch5 },
  { name: 'Open-Ear Headphones', query: 'UGREEN', image: IMG.audio1 },
  { name: 'Outdoor Security Cameras', query: 'AOSU', image: IMG.camera1 },
  { name: 'Portable Cinema Screens', query: 'Magcubic', image: IMG.projector2 },
  { name: 'Portable Power Banks', query: 'Power', image: IMG.powerBank },
  { name: 'Redragon Gaming Gear', query: 'Redragon', image: IMG.keyboard },
  { name: 'Smart Cameras', query: 'AOSU', image: IMG.camera3 },
  { name: 'Smart Doorbells', query: 'Doorbell', image: IMG.camera2 },
  { name: 'Smart Lighting & Bulbs', query: 'Smart', image: IMG.smartLight },
  { name: 'Smart Plugs', query: 'Smart', image: IMG.smartPlug },
  { name: 'Smart Watches', query: 'Watch', image: '/collections/smartwatch.jpg' },
  { name: 'Teclast Android Tablets', query: 'Teclast', image: IMG.tablet },
  { name: 'UGREEN Audio & Hubs', query: 'UGREEN', image: IMG.audio2 },
];

