import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'ph-1',
    name: 'Veloce 15 Pro Max',
    category: 'smartphone',
    brand: 'Veloce',
    description: 'Forged in titanium, featuring the revolutionary 3nm Quantum Fusion chip, customizable Action button, and the most powerful zoom system ever on a smartphone.',
    price: 1199,
    rating: 4.9,
    reviewsCount: 312,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80'
    ],
    colors: [
      { name: 'Titanium Gray', hex: '#8E8E93', hueShift: 0 },
      { name: 'Titanium Blue', hex: '#2F4F4F', hueShift: 120 },
      { name: 'Titanium Black', hex: '#1C1C1E', hueShift: -45 },
      { name: 'Titanium Gold', hex: '#E5C158', hueShift: 45 }
    ],
    storage: [
      { size: '256 GB', priceBump: 0 },
      { size: '512 GB', priceBump: 200 },
      { size: '1 TB', priceBump: 400 }
    ],
    ram: [
      { size: '8 GB', priceBump: 0 },
      { size: '12 GB', priceBump: 100 }
    ],
    specs: {
      screen: '6.7" Super Fluid OLED ProMotion, 120Hz',
      processor: 'Quantum Fusion A18 (3nm)',
      camera: '48MP Main + 12MP Ultra-Wide + 12MP 5x Telephoto',
      battery: '4852 mAh, 30W Wired, MagCharge 15W',
      weight: '221g',
      os: 'VeloceOS 18'
    },
    highlights: [
      'Aerospace-grade titanium design with contoured edges',
      'Photonic Engine with unmatched night mode portraits',
      'Interactive Dynamic Island for background updates',
      'All-day battery life with up to 29 hours video playback'
    ],
    featured: true,
    stock: 24
  },
  {
    id: 'ph-2',
    name: 'Aero Nebula S24 Ultra',
    category: 'smartphone',
    brand: 'Aero',
    description: 'Welcome to the era of mobile AI. With Galaxy-class AI, translate calls live, circle to search instantly, and capture breathtaking night portraits in raw quality.',
    price: 1299,
    rating: 4.8,
    reviewsCount: 245,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80'
    ],
    colors: [
      { name: 'Titanium Violet', hex: '#4B3F72', hueShift: 160 },
      { name: 'Titanium Yellow', hex: '#F0E68C', hueShift: 45 },
      { name: 'Titanium Gray', hex: '#7E8082', hueShift: 0 },
      { name: 'Titanium Green', hex: '#556B2F', hueShift: 90 }
    ],
    storage: [
      { size: '256 GB', priceBump: 0 },
      { size: '512 GB', priceBump: 150 },
      { size: '1 TB', priceBump: 350 }
    ],
    ram: [
      { size: '12 GB', priceBump: 0 },
      { size: '16 GB', priceBump: 120 }
    ],
    specs: {
      screen: '6.8" Dynamic AMOLED 2X, QHD+, 120Hz',
      processor: 'Snapdragon X Elite Mobile AI',
      camera: '200MP Main + 50MP 5x Zoom + 12MP Wide + 10MP 3x Zoom',
      battery: '5000 mAh, 45W Super Fast Charging 2.0',
      weight: '232g',
      os: 'Android 14 (OneUI 6.1)'
    },
    highlights: [
      'Integrated S-Pen stylus with ultra-low latency response',
      'Live Translate - real-time two-way call voice translation',
      'Armor Aluminum frame with Scratch-resistant Gorilla Glass Shield',
      'Generative Edit photo tool powered by on-device NPU'
    ],
    featured: true,
    stock: 15
  },
  {
    id: 'ph-3',
    name: 'Nexus Horizon Flip',
    category: 'smartphone',
    brand: 'Nexus',
    description: 'Flip the script on smartphones. Pocket-sized portability combined with a versatile outer flex window and a multi-angle high-definition camera system.',
    price: 999,
    rating: 4.6,
    reviewsCount: 184,
    image: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80'
    ],
    colors: [
      { name: 'Mint Green', hex: '#D2F1D2', hueShift: 80 },
      { name: 'Lavender Mist', hex: '#E6E6FA', hueShift: -110 },
      { name: 'Shadow Black', hex: '#212121', hueShift: 0 },
      { name: 'Champagne Rose', hex: '#FFB7C5', hueShift: -30 }
    ],
    storage: [
      { size: '256 GB', priceBump: 0 },
      { size: '512 GB', priceBump: 150 }
    ],
    ram: [
      { size: '8 GB', priceBump: 0 },
      { size: '12 GB', priceBump: 80 }
    ],
    specs: {
      screen: '6.7" Folding Dynamic AMOLED (Main), 3.4" Super AMOLED (Cover)',
      processor: 'Snapdragon 8 Gen 3 Plus',
      camera: '50MP Dual-Pixel + 12MP Wide Camera',
      battery: '4000 mAh, 25W Fast Charge',
      weight: '187g',
      os: 'Android 14'
    },
    highlights: [
      'Sturdy Dual-Rail Flex Hinge with dust and water resistance IP48',
      'Large immersive outer display with widgets, camera feed, and keyboard',
      'Hands-free Flex Cam for steady, self-supported group photos',
      'Incredibly lightweight and folds completely flat with no gaps'
    ],
    featured: false,
    stock: 12
  },
  {
    id: 'ph-4',
    name: 'Aero Pure 8 Lite',
    category: 'smartphone',
    brand: 'Aero',
    description: 'Sleek, lightweight smartphone offering clean, stock Android experience with advanced Google Tensor-level AI photography features at an accessible price.',
    price: 599,
    rating: 4.5,
    reviewsCount: 95,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80'
    ],
    colors: [
      { name: 'Obsidian Black', hex: '#2C3E50', hueShift: 0 },
      { name: 'Porcelain White', hex: '#F5F5F5', hueShift: 150 },
      { name: 'Bay Blue', hex: '#4A90E2', hueShift: 90 }
    ],
    storage: [
      { size: '128 GB', priceBump: 0 },
      { size: '256 GB', priceBump: 80 }
    ],
    ram: [
      { size: '8 GB', priceBump: 0 }
    ],
    specs: {
      screen: '6.1" OLED Display, Smooth 90Hz Refresh',
      processor: 'Tensor Core G3 (4nm)',
      camera: '64MP Main + 13MP Ultra-Wide with Macro Focus',
      battery: '4492 mAh, 18W Fast Charging',
      weight: '193g',
      os: 'Android 14 (Stock UI)'
    },
    highlights: [
      'Magic Eraser and Photo Unblur to instantly salvage photos',
      'IP67 Water & Dust Resistance with Corning Gorilla Glass 3',
      '7 Years of direct security patches and OS updates guaranteed',
      'Extremely slim form factor with dynamic tactile haptics'
    ],
    featured: false,
    stock: 45
  },
  {
    id: 'lt-1',
    name: 'Zenith Book Air 14',
    category: 'laptop',
    brand: 'Zenith',
    description: 'Incredibly thin, astonishingly powerful. The Zenith Book Air 14 combines sleek all-aluminum structural engineering with silent, fanless operation and up to 22 hours of battery life.',
    price: 1299,
    rating: 4.9,
    reviewsCount: 420,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1496181130204-755241524eab?w=600&auto=format&fit=crop&q=80'
    ],
    colors: [
      { name: 'Space Gray', hex: '#5A5D64', hueShift: 0 },
      { name: 'Starlight Gold', hex: '#F0E6D2', hueShift: 30 },
      { name: 'Midnight Blue', hex: '#1D2A3A', hueShift: -110 },
      { name: 'Silver Slate', hex: '#D2D3D5', hueShift: 180 }
    ],
    storage: [
      { size: '512 GB PCIe 4.0 SSD', priceBump: 0 },
      { size: '1 TB PCIe 4.0 SSD', priceBump: 200 },
      { size: '2 TB PCIe 4.0 SSD', priceBump: 450 }
    ],
    ram: [
      { size: '16 GB Unified LPDDR5X', priceBump: 0 },
      { size: '24 GB Unified LPDDR5X', priceBump: 150 },
      { size: '32 GB Unified LPDDR5X', priceBump: 300 }
    ],
    specs: {
      screen: '14.2" Liquid Retina XDR, Liquid IPS 120Hz, 500 nits',
      processor: 'Z3 Silicon M-Core (10-Core CPU, 12-Core GPU)',
      graphics: 'Integrated M-Core GPU with Hardware Ray-Tracing',
      battery: '66.5 Whr Battery (Up to 22 Hours Web Browsing)',
      weight: '1.24 kg (2.7 lbs)',
      os: 'ZenithOS Monterey'
    },
    highlights: [
      'Completely fanless, noise-free design under full professional stress',
      'Stunning Liquid Retina display with 1 billion colors support',
      'Six-speaker spatial audio system with force-cancelling woofers',
      'Three-microphone studio array with voice isolation intelligence'
    ],
    featured: true,
    stock: 18
  },
  {
    id: 'lt-2',
    name: 'Zenith Book Pro 16',
    category: 'laptop',
    brand: 'Zenith',
    description: 'The ultimate powerhouse for creators and developers. Unleash raw computing speed with the state-of-the-art Z3 Max processor, studio-grade screen, and premium physical IO ports.',
    price: 2499,
    rating: 4.9,
    reviewsCount: 156,
    image: 'https://images.unsplash.com/photo-1496181130204-755241524eab?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1496181130204-755241524eab?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=600&auto=format&fit=crop&q=80'
    ],
    colors: [
      { name: 'Space Black', hex: '#1B1C1E', hueShift: -30 },
      { name: 'Silver Matte', hex: '#E3E4E6', hueShift: 0 }
    ],
    storage: [
      { size: '1 TB PCIe 4.0 SSD', priceBump: 0 },
      { size: '2 TB PCIe 4.0 SSD', priceBump: 300 },
      { size: '4 TB PCIe 4.0 SSD', priceBump: 800 }
    ],
    ram: [
      { size: '32 GB Extreme RAM', priceBump: 0 },
      { size: '48 GB Extreme RAM', priceBump: 250 },
      { size: '64 GB Extreme RAM', priceBump: 500 },
      { size: '128 GB Extreme RAM', priceBump: 1100 }
    ],
    specs: {
      screen: '16.2" Mini-LED XDR Display, 120Hz ProMotion, 1600 nits peak',
      processor: 'Z3 Max Super-Core (16-Core CPU, 40-Core GPU)',
      graphics: 'Z3 Max 40-Core GPU (Ray-Tracing Engine)',
      battery: '100 Whr Battery (Up to 18 Hours Workload)',
      weight: '2.15 kg (4.7 lbs)',
      os: 'ZenithOS Monterey'
    },
    highlights: [
      'Liquid Cooling active architecture with ultra-silent dual turbo fans',
      'Comprehensive ports: HDMI 2.1, SDXC card slot, MagSafe 3, 3x Thunderbolt 4',
      'Supports up to four external high-resolution Pro Displays simultaneously',
      'Studio-grade hardware DAC headphone jack with high-impedance headphones support'
    ],
    featured: true,
    stock: 9
  },
  {
    id: 'lt-3',
    name: 'Aero Blade X15 Gaming',
    category: 'laptop',
    brand: 'Aero',
    description: 'Rule the battlefield in solid style. Engineered with desktop-caliber RTX graphics, intelligent dual liquid-metal cooling, and a blistering 240Hz screen.',
    price: 1899,
    rating: 4.7,
    reviewsCount: 228,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=600&auto=format&fit=crop&q=80'
    ],
    colors: [
      { name: 'Anodized Black RGB', hex: '#111111', hueShift: 0 },
      { name: 'Mercury Silver RGB', hex: '#C0C0C0', hueShift: 180 }
    ],
    storage: [
      { size: '1 TB NVMe SSD Gen 5', priceBump: 0 },
      { size: '2 TB NVMe SSD Gen 5', priceBump: 180 },
      { size: '4 TB Dual RAID 0 SSD', priceBump: 450 }
    ],
    ram: [
      { size: '16 GB DDR5 5600MHz', priceBump: 0 },
      { size: '32 GB DDR5 5600MHz', priceBump: 120 },
      { size: '64 GB DDR5 5600MHz', priceBump: 350 }
    ],
    specs: {
      screen: '15.6" QHD+ IPS display, 240Hz, G-Sync, 100% DCI-P3',
      processor: 'Intel Core i9-14900HX (24-Cores, 5.8GHz Turbo)',
      graphics: 'NVIDIA GeForce RTX 4080 Mobile (12GB GDDR6, 175W)',
      battery: '90 Whr Battery (Up to 6 Hours light gaming/browsing)',
      weight: '2.35 kg (5.1 lbs)',
      os: 'Windows 11 Home Pro'
    },
    highlights: [
      'Dynamic RGB per-key backlighting synced with Razer Chroma ecosystem',
      'Vapor Chamber cooling with thermal liquid-metal paste on CPU/GPU',
      'Advanced Optimus technology allows hardware-level display-MUX switching',
      'Solid CNC milled aerospace-grade aluminum chassis under 0.7 inches'
    ],
    featured: false,
    stock: 14
  },
  {
    id: 'lt-4',
    name: 'Nexus Slate Mate 13',
    category: 'laptop',
    brand: 'Nexus',
    description: 'The ultimate versatile 2-in-1 hybrid. Detachable keyboard, stylus touch support, and Snapdragon-powered Windows architecture that starts up instantly.',
    price: 849,
    rating: 4.4,
    reviewsCount: 112,
    image: 'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=600&auto=format&fit=crop&q=80'
    ],
    colors: [
      { name: 'Platinum Silver', hex: '#E5E8EB', hueShift: 0 },
      { name: 'Graphite Black', hex: '#343D46', hueShift: -30 },
      { name: 'Forest Green', hex: '#4F5D53', hueShift: 100 }
    ],
    storage: [
      { size: '256 GB PCIe SSD', priceBump: 0 },
      { size: '512 GB PCIe SSD', priceBump: 90 },
      { size: '1 TB PCIe SSD', priceBump: 200 }
    ],
    ram: [
      { size: '8 GB LPDDR5X', priceBump: 0 },
      { size: '16 GB LPDDR5X', priceBump: 100 }
    ],
    specs: {
      screen: '13.3" PixelSense Flow touchscreen, 120Hz refresh, Dolby Vision',
      processor: 'Snapdragon X Plus AI (10-Core)',
      graphics: 'Qualcomm Adreno Graphics Engine',
      battery: '48 Whr (Up to 15 Hours of dynamic mix workloads)',
      weight: '0.88 kg (1.9 lbs - without Keyboard)',
      os: 'Windows 11 Home (ARM Native)'
    },
    highlights: [
      'Seamless transition from a tablet to a full laptop with detachable keycover',
      'Touch pen magnetic charging channel directly on the device spine',
      'Dual 1080p studio webcams with dynamic Windows Studio camera effects',
      'Ultra portable, light enough to carry in a small folder bag'
    ],
    featured: false,
    stock: 30
  }
];

export const BRANDS = Array.from(new Set(PRODUCTS.map(p => p.brand)));
