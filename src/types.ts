export interface DeviceColor {
  name: string;
  hex: string;
  hueShift?: number; // Used to simulate color variations on the main image dynamically
}

export interface ConfigOption {
  size: string;
  priceBump: number;
}

export interface Product {
  id: string;
  name: string;
  category: 'smartphone' | 'laptop';
  brand: string;
  description: string;
  price: number; // Base price
  rating: number;
  reviewsCount: number;
  image: string; // URL
  images: string[]; // Thumbnail gallery URLs
  colors: DeviceColor[];
  storage: ConfigOption[];
  ram: ConfigOption[];
  specs: {
    screen: string;
    processor: string;
    graphics?: string; // Laptop specific
    camera?: string; // Smartphone specific
    battery: string;
    weight: string;
    os: string;
  };
  highlights: string[];
  featured: boolean;
  stock: number;
}

export interface CartItem {
  id: string; // Unique ID (product.id + color + storage + ram)
  product: Product;
  quantity: number;
  selectedColor: DeviceColor;
  selectedStorage: ConfigOption;
  selectedRAM: ConfigOption;
  itemPrice: number; // calculated price based on selections
}

export interface OrderDetails {
  id: string;
  items: CartItem[];
  total: number;
  customerName: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
  status: 'confirmed' | 'processing' | 'shipped' | 'delivered';
  timeline: {
    status: 'confirmed' | 'processing' | 'shipped' | 'delivered';
    title: string;
    description: string;
    timestamp: string;
    completed: boolean;
  }[];
  createdAt: string;
}

export interface SearchFilters {
  category: 'all' | 'smartphone' | 'laptop';
  brand: string[];
  minPrice: number;
  maxPrice: number;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating';
  searchQuery: string;
}
