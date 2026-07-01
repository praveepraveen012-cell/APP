import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  SlidersHorizontal, Sparkles, Smartphone, Laptop, ChevronLeft, ChevronRight, 
  ArrowRight, ShieldCheck, Undo2, Coins, ArrowUpRight, Check, Star 
} from 'lucide-react';

import { PRODUCTS, BRANDS } from './data';
import { Product, CartItem, SearchFilters } from './types';

// Custom subcomponents
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductDetails from './components/ProductDetails';
import ComparisonDrawer from './components/ComparisonDrawer';
import SidebarCart from './components/SidebarCart';
import CheckoutModal from './components/CheckoutModal';

export default function App() {
  // --- STATE SYSTEM ---
  const [activeCategory, setActiveCategory] = useState<'all' | 'smartphone' | 'laptop'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filter settings
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number>(3000);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [showFilters, setShowFilters] = useState(false);

  // Cart & Bookmarks with local storage recovery
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('electro_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [bookmarks, setBookmarks] = useState<Product[]>(() => {
    const saved = localStorage.getItem('electro_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  // Active detail views & modal states
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [comparisons, setComparisons] = useState<Product[]>([]);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Checkout flow state
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutDiscount, setCheckoutDiscount] = useState({ code: '', pct: 0 });
  const [checkoutShippingFee, setCheckoutShippingFee] = useState(15);

  // Hero Spotlight Slider active index
  const [heroIndex, setHeroIndex] = useState(0);

  // --- LOCAL STORAGE EFFECTS ---
  useEffect(() => {
    localStorage.setItem('electro_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('electro_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  // --- SPOTLIGHT HERO DATA ---
  const featuredHeroItems = useMemo(() => {
    return PRODUCTS.filter(p => p.featured);
  }, []);

  // Auto rotate hero spot every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % featuredHeroItems.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [featuredHeroItems.length]);

  // --- SEARCH, FILTER & SORT LOGIC ---
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Category Filter
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      // Search query
      if (
        searchQuery && 
        !product.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !product.brand.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !product.description.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      // Brand filter
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
        return false;
      }
      // Price filter
      if (product.price > priceRange) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'featured') {
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      }
      if (sortBy === 'price-asc') {
        return a.price - b.price;
      }
      if (sortBy === 'price-desc') {
        return b.price - a.price;
      }
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      return 0;
    });
  }, [activeCategory, searchQuery, selectedBrands, priceRange, sortBy]);

  // --- EVENT HANDLERS ---
  
  // Cart Adjustments
  const handleAddToCart = (item: CartItem) => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex((i) => i.id === item.id);
      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += item.quantity;
        return updated;
      }
      return [...prevCart, item];
    });
    // Visual cart feedback
    setIsCartOpen(true);
  };

  const handleQuickAdd = (product: Product) => {
    const defaultItem: CartItem = {
      id: `${product.id}-${product.colors[0].name.replace(/\s+/g, '')}-${product.storage[0].size.replace(/\s+/g, '')}-Standard`,
      product,
      quantity: 1,
      selectedColor: product.colors[0],
      selectedStorage: product.storage[0],
      selectedRAM: product.ram[0] || { size: 'Standard', priceBump: 0 },
      itemPrice: product.price,
    };
    handleAddToCart(defaultItem);
  };

  const handleUpdateCartQuantity = (id: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      });
    });
  };

  const handleRemoveCartItem = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Bookmark toggling
  const handleToggleBookmark = (product: Product) => {
    setBookmarks((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  // Product Comparison list toggling
  const handleToggleComparison = (product: Product) => {
    setComparisons((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= 3) {
        alert("Maximum of 3 devices can be compared at once! Please remove one first.");
        return prev;
      }
      return [...prev, product];
    });
    setIsComparisonOpen(true);
  };

  const handleRemoveComparison = (id: string) => {
    setComparisons((prev) => prev.filter((p) => p.id !== id));
  };

  // Brand multi-selection filter
  const handleBrandToggle = (brand: string) => {
    setSelectedBrands((prev) => {
      if (prev.includes(brand)) {
        return prev.filter((b) => b !== brand);
      }
      return [...prev, brand];
    });
  };

  const handleTriggerCheckout = (code: string, pct: number, shipping: number) => {
    setCheckoutDiscount({ code, pct });
    setCheckoutShippingFee(shipping);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-gray-800 font-sans relative overflow-x-hidden pb-12">
      
      {/* 1. AMBIENT BACKGROUND GLOW PARTICLES (Creative Animation) */}
      <div className="absolute top-0 inset-x-0 h-[800px] pointer-events-none -z-10 overflow-hidden">
        {/* Neon blue ambient light bubble */}
        <motion.div
          animate={{
            x: [0, 40, -40, 0],
            y: [0, -40, 40, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 15,
            ease: 'easeInOut',
          }}
          className="absolute top-32 left-[15%] w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl"
        />
        {/* Neon violet ambient light bubble */}
        <motion.div
          animate={{
            x: [0, -30, 30, 0],
            y: [0, 30, -30, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 18,
            ease: 'easeInOut',
          }}
          className="absolute top-96 right-[15%] w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"
        />
      </div>

      {/* 2. STICKY NAVBAR */}
      <Navbar
        cart={cart}
        bookmarks={bookmarks}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onCartToggle={() => setIsCartOpen(!isCartOpen)}
        onBookmarkClick={(product) => setSelectedProduct(product)}
        onRemoveBookmark={(id) => setBookmarks((prev) => prev.filter((p) => p.id !== id))}
        comparisons={comparisons}
        onOpenComparisons={() => setIsComparisonOpen(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-12">
        
        {/* 3. HERO SPOTLIGHT SLIDER (Creative Animated Hero Section) */}
        <div className="w-full relative rounded-3xl bg-gradient-to-br from-gray-900 to-indigo-950 overflow-hidden shadow-2xl h-[400px] sm:h-[480px]">
          
          {/* Subtle laser background details */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.15),transparent_50%)]" />
          <div className="absolute inset-0 bg-linear-to-r from-gray-950/70 via-transparent to-transparent z-10" />

          {/* Carousel Contents */}
          <AnimatePresence mode="wait">
            <motion.div
              key={heroIndex}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 p-6 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 h-full"
            >
              {/* Product Copy & CTA */}
              <div className="flex-1 text-white z-10 space-y-3.5 sm:space-y-5 text-center md:text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/15 border border-indigo-500/20 rounded-full text-[10px] tracking-widest font-mono uppercase text-indigo-300 font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                  FLAGSHIP SPOTLIGHT CUSTOM BUILD
                </div>

                <h1 className="font-display font-black text-3xl sm:text-5xl leading-tight tracking-tight text-white max-w-lg">
                  {featuredHeroItems[heroIndex].name}
                </h1>

                <p className="text-gray-300 font-sans text-xs sm:text-sm leading-relaxed max-w-md mx-auto md:mx-0">
                  {featuredHeroItems[heroIndex].description}
                </p>

                {/* Micro tech specs row */}
                <div className="flex flex-wrap justify-center md:justify-start gap-2.5 font-mono text-[10px] text-gray-400">
                  <span className="bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                    {featuredHeroItems[heroIndex].specs.processor}
                  </span>
                  <span className="bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                    {featuredHeroItems[heroIndex].specs.screen}
                  </span>
                  <span className="bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                    {featuredHeroItems[heroIndex].specs.weight}
                  </span>
                </div>

                {/* Hero CTA Button */}
                <div className="pt-2">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setSelectedProduct(featuredHeroItems[heroIndex])}
                    className="bg-white hover:bg-gray-50 text-indigo-950 font-sans font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-xl cursor-pointer transition-colors mx-auto md:mx-0 group"
                  >
                    <span>Configure Specifications</span>
                    <ArrowUpRight className="w-4 h-4 text-indigo-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.button>
                </div>
              </div>

              {/* Product Visual Framing Area */}
              <div className="flex-1 h-44 sm:h-72 w-full flex items-center justify-center relative">
                {/* Visual platform base glowing */}
                <div className="absolute bottom-4 sm:bottom-12 w-48 sm:w-72 h-8 sm:h-12 bg-indigo-500/20 blur-xl rounded-full scale-110" />
                
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 5,
                    ease: 'easeInOut',
                  }}
                  className="max-h-full max-w-full flex items-center justify-center p-2 sm:p-4"
                >
                  <img
                    src={featuredHeroItems[heroIndex].image}
                    alt={featuredHeroItems[heroIndex].name}
                    referrerPolicy="no-referrer"
                    className="max-h-40 sm:max-h-64 object-contain drop-shadow-[0_25px_25px_rgba(0,0,0,0.65)]"
                  />
                </motion.div>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Slider Controllers (Arrows) */}
          <div className="absolute bottom-6 right-6 z-20 flex gap-2">
            <button
              onClick={() => setHeroIndex((prev) => (prev - 1 + featuredHeroItems.length) % featuredHeroItems.length)}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 border border-white/5 hover:text-white transition-all cursor-pointer backdrop-blur-xs"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setHeroIndex((prev) => (prev + 1) % featuredHeroItems.length)}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 border border-white/5 hover:text-white transition-all cursor-pointer backdrop-blur-xs"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Slider Dot Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 md:left-12 md:translate-x-0 z-20 flex gap-2">
            {featuredHeroItems.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setHeroIndex(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  heroIndex === idx ? 'w-6 bg-white' : 'w-2 bg-white/30'
                }`}
              />
            ))}
          </div>

        </div>

        {/* 4. SELECTION CONTROLS: SEARCH, FILTER TOGGLE & CATEGORIES */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200/70 pb-5">
          <div className="flex items-center gap-2">
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-gray-900">
              {activeCategory === 'all' ? 'All Tech Laboratory Inventory' : activeCategory === 'smartphone' ? 'Premium Mobile Handsets' : 'High Performance Laptops'}
            </h2>
            <span className="bg-indigo-50 text-indigo-700 font-mono text-xs font-semibold px-2 py-0.5 rounded-md">
              {filteredProducts.length} items
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Toggle Filters bar */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-2.5 rounded-xl border font-sans text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                showFilters 
                  ? 'border-indigo-200 bg-indigo-50 text-indigo-700 shadow-xs' 
                  : 'border-gray-200 hover:bg-gray-50 text-gray-700'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
              {selectedBrands.length > 0 && (
                <span className="bg-indigo-600 text-white w-4 h-4 rounded-full font-mono text-[10px] font-bold flex items-center justify-center">
                  {selectedBrands.length}
                </span>
              )}
            </button>

            {/* Sort Dropdown Selector */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2.5 rounded-xl border border-gray-200 text-xs font-sans font-semibold text-gray-700 bg-white focus:outline-hidden focus:border-indigo-500 cursor-pointer"
            >
              <option value="featured">🔥 Sort: Featured first</option>
              <option value="price-asc">💵 Price: Low to High</option>
              <option value="price-desc">💸 Price: High to Low</option>
              <option value="rating">★ Rating: Highest first</option>
            </select>
          </div>
        </div>

        {/* 5. SIDE FILTER BOARD (Collapsible with layout animation) */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden bg-white rounded-2xl border border-gray-100 p-5 shadow-xs space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
                
                {/* Brand selection checkboxes */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">Filter by Brand</h4>
                  <div className="flex flex-wrap gap-2">
                    {BRANDS.map((brand) => {
                      const isSelected = selectedBrands.includes(brand);
                      return (
                        <button
                          key={brand}
                          onClick={() => handleBrandToggle(brand)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer border transition-all ${
                            isSelected 
                              ? 'bg-indigo-600 text-white border-indigo-600 font-semibold' 
                              : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300'
                          }`}
                        >
                          {brand}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Price range index slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">
                    <span>Max Budget Limit</span>
                    <span className="text-indigo-600 font-extrabold">${priceRange}</span>
                  </div>
                  <input
                    type="range"
                    min={500}
                    max={3000}
                    step={100}
                    value={priceRange}
                    onChange={(e) => setPriceRange(parseInt(e.target.value))}
                    className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-gray-100 rounded-lg appearance-none"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                    <span>$500</span>
                    <span>$3000</span>
                  </div>
                </div>

                {/* Reset criteria button */}
                <div className="flex items-end justify-start md:justify-end">
                  <button
                    onClick={() => {
                      setSelectedBrands([]);
                      setPriceRange(3000);
                      setSortBy('featured');
                      setSearchQuery('');
                    }}
                    className="text-xs font-semibold text-red-500 hover:text-red-700 hover:underline cursor-pointer flex items-center gap-1.5"
                  >
                    <Undo2 className="w-4 h-4" /> Clear All Filters
                  </button>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 6. MAIN PRODUCTS GRID */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center flex flex-col items-center gap-3 text-gray-400">
            <div className="w-16 h-16 rounded-full bg-gray-100 text-gray-300 flex items-center justify-center animate-pulse">
              <SlidersHorizontal className="w-8 h-8 stroke-1" />
            </div>
            <h3 className="font-display font-semibold text-gray-700 text-base">No Matching Tech Devices Found</h3>
            <p className="text-xs max-w-sm font-sans">
              We couldn't locate any products matching your specific brand selection, search parameters or budget constraints. Consider adjusting your thresholds.
            </p>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => {
                const isBookmarked = bookmarks.some((p) => p.id === product.id);
                const isInComparison = comparisons.some((p) => p.id === product.id);

                return (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProductCard
                      product={product}
                      isBookmarked={isBookmarked}
                      isInComparison={isInComparison}
                      onSelect={() => setSelectedProduct(product)}
                      onToggleBookmark={() => handleToggleBookmark(product)}
                      onToggleComparison={() => handleToggleComparison(product)}
                      onQuickAdd={() => handleQuickAdd(product)}
                    />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* 7. QUALITY ASSURANCE FEATURES ROW (Sleek layout variation) */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 font-sans shadow-xs mt-12">
          
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Hardware Authenticity Guaranteed</h4>
              <p className="text-xs text-gray-500 mt-1 leading-normal">
                100% original manufacturer builds. Factory sealed packaging directly delivered to your address.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
              <Coins className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Flexible Credit Financing</h4>
              <p className="text-xs text-gray-500 mt-1 leading-normal">
                0% APR finance interest plans for 12 months with leading commercial banks and payment systems.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Aura Drone Dispatch</h4>
              <p className="text-xs text-gray-500 mt-1 leading-normal">
                Same-day secure parcel processing with real-time tracking support from logistics nodes.
              </p>
            </div>
          </div>

        </div>

      </main>

      {/* --- FLOATING OVERLAYS, DRAWER SHEETS & MODALS --- */}

      {/* A. PRODUCT BUILDER DETAIL VIEW MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetails
            product={selectedProduct}
            isBookmarked={bookmarks.some((p) => p.id === selectedProduct.id)}
            onClose={() => setSelectedProduct(null)}
            onToggleBookmark={() => handleToggleBookmark(selectedProduct)}
            onAddToCart={handleAddToCart}
          />
        )}
      </AnimatePresence>

      {/* B. SIDEBAR SHOPPING CART SLIDER */}
      <SidebarCart
        cart={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onTriggerCheckout={handleTriggerCheckout}
      />

      {/* C. COMPARISON LAB DRAWER */}
      <ComparisonDrawer
        products={comparisons}
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
        onRemove={handleRemoveComparison}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      {/* D. SAFE MULTI-STEP CHECKOUT MODAL */}
      <CheckoutModal
        cart={cart}
        isOpen={isCheckoutOpen}
        discountCode={checkoutDiscount.code}
        discountPct={checkoutDiscount.pct}
        shippingFee={checkoutShippingFee}
        onClose={() => setIsCheckoutOpen(false)}
        onClearCart={() => setCart([])}
      />

    </div>
  );
}
