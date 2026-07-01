import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, Heart, Smartphone, Laptop, Scale, X, Trash2 } from 'lucide-react';
import { Product, CartItem } from '../types';

interface NavbarProps {
  cart: CartItem[];
  bookmarks: Product[];
  activeCategory: 'all' | 'smartphone' | 'laptop';
  setActiveCategory: (cat: 'all' | 'smartphone' | 'laptop') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onCartToggle: () => void;
  onBookmarkClick: (product: Product) => void;
  onRemoveBookmark: (productId: string) => void;
  comparisons: Product[];
  onOpenComparisons: () => void;
}

export default function Navbar({
  cart,
  bookmarks,
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  onCartToggle,
  onBookmarkClick,
  onRemoveBookmark,
  comparisons,
  onOpenComparisons,
}: NavbarProps) {
  const [showBookmarksDropdown, setShowBookmarksDropdown] = useState(false);

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full glass border-b border-gray-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-2 shrink-0">
            <motion.div
              initial={{ rotate: -10, scale: 0.9 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 12 }}
              className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-500 to-indigo-700 flex items-center justify-center text-white shadow-md shadow-indigo-200"
            >
              <Smartphone className="w-5 h-5 absolute -translate-x-1 -translate-y-1" />
              <Laptop className="w-5 h-5 absolute translate-x-1 translate-y-1" />
            </motion.div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-gray-900 leading-none">
                ELECTRO
              </span>
              <span className="font-sans font-medium text-[10px] tracking-widest text-indigo-600 uppercase leading-none mt-1">
                AURA DEVICES
              </span>
            </div>
          </div>

          {/* Search bar - hidden or minimized on small screens, full on md */}
          <div className="hidden md:flex flex-1 max-w-md relative">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Search smartphones, gaming rigs, pro ultrabooks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:outline-hidden focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all font-sans text-sm bg-gray-50/50"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            {/* Category selection bar */}
            <div className="hidden sm:flex items-center bg-gray-100/80 p-1 rounded-xl gap-1">
              {(['all', 'smartphone', 'laptop'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-sans uppercase tracking-wider transition-all cursor-pointer relative ${
                    activeCategory === cat ? 'text-indigo-700' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {activeCategory === cat && (
                    <motion.div
                      layoutId="nav-category-bg"
                      className="absolute inset-0 bg-white rounded-lg shadow-xs border border-indigo-100/10"
                      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1">
                    {cat === 'smartphone' && <Smartphone className="w-3.5 h-3.5" />}
                    {cat === 'laptop' && <Laptop className="w-3.5 h-3.5" />}
                    {cat === 'all' && 'All'}
                    {cat !== 'all' && `${cat}s`}
                  </span>
                </button>
              ))}
            </div>

            {/* Comparison button */}
            {comparisons.length > 0 && (
              <motion.button
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileTap={{ scale: 0.95 }}
                onClick={onOpenComparisons}
                className="p-2.5 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 relative transition-colors cursor-pointer"
                title="Open Product Comparison"
              >
                <Scale className="w-5 h-5" />
                <span className="absolute -top-1.5 -right-1.5 bg-indigo-600 text-white font-mono text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-pulse">
                  {comparisons.length}
                </span>
              </motion.button>
            )}

            {/* Bookmarks Toggle with dropdown */}
            <div className="relative">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowBookmarksDropdown(!showBookmarksDropdown)}
                className={`p-2.5 rounded-xl border transition-colors cursor-pointer relative ${
                  showBookmarksDropdown 
                    ? 'border-red-200 bg-red-50 text-red-600' 
                    : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Heart className={`w-5 h-5 ${bookmarks.length > 0 ? 'fill-red-500 text-red-500' : ''}`} />
                {bookmarks.length > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1.5 -right-1.5 bg-red-500 text-white font-mono text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md"
                  >
                    {bookmarks.length}
                  </motion.span>
                )}
              </motion.button>

              <AnimatePresence>
                {showBookmarksDropdown && (
                  <>
                    {/* Backdrop cover to click away */}
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setShowBookmarksDropdown(false)} 
                    />
                    
                    <motion.div
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 py-2 p-3 overflow-hidden"
                    >
                      <div className="flex items-center justify-between pb-2 border-b border-gray-100 mb-2 px-1">
                        <span className="font-display font-semibold text-sm text-gray-800 flex items-center gap-1.5">
                          <Heart className="w-4 h-4 fill-red-500 text-red-500" /> Favorites
                        </span>
                        <span className="text-xs font-mono text-gray-400">
                          {bookmarks.length} {bookmarks.length === 1 ? 'item' : 'items'}
                        </span>
                      </div>

                      {bookmarks.length === 0 ? (
                        <div className="py-8 px-4 text-center text-gray-400 flex flex-col items-center gap-2">
                          <Heart className="w-8 h-8 text-gray-300 stroke-1" />
                          <p className="text-xs font-sans">Your wishlist is empty.</p>
                          <p className="text-[10px] text-gray-400">Tap heart icons on products to add.</p>
                        </div>
                      ) : (
                        <div className="max-h-64 overflow-y-auto no-scrollbar space-y-2">
                          {bookmarks.map((product) => (
                            <div 
                              key={product.id}
                              className="flex items-center justify-between p-1.5 rounded-xl hover:bg-gray-50 transition-colors"
                            >
                              <div 
                                className="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0"
                                onClick={() => {
                                  onBookmarkClick(product);
                                  setShowBookmarksDropdown(false);
                                }}
                              >
                                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center shrink-0 overflow-hidden border border-gray-100">
                                  <img
                                    src={product.image}
                                    alt={product.name}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <h4 className="font-sans font-medium text-xs text-gray-800 truncate">
                                    {product.name}
                                  </h4>
                                  <p className="font-mono text-[10px] text-indigo-600 font-bold mt-0.5">
                                    ${product.price}
                                  </p>
                                </div>
                              </div>
                              <button
                                onClick={() => onRemoveBookmark(product.id)}
                                className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50/50 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Shopping Cart Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={onCartToggle}
              className="p-2.5 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 relative transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="hidden sm:inline font-sans text-xs font-semibold text-gray-700">Cart</span>
              <AnimatePresence mode="popLayout">
                {cartItemsCount > 0 && (
                  <motion.span
                    key="cart-badge"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    className="absolute -top-1.5 -right-1.5 bg-indigo-600 text-white font-mono text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md shadow-indigo-100"
                  >
                    {cartItemsCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

          </div>
        </div>

        {/* Small screen Search bar - visible only on mobile */}
        <div className="md:hidden pb-4 pt-1 flex relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400 pb-4 pt-1">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:outline-hidden focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all font-sans text-sm bg-gray-50/50"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600 pb-4 pt-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>
    </header>
  );
}
