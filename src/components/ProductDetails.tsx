import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, Heart, Check, HelpCircle, HardDrive, Cpu, ShieldAlert, BadgeInfo } from 'lucide-react';
import { Product, DeviceColor, ConfigOption, CartItem } from '../types';

interface ProductDetailsProps {
  product: Product;
  isBookmarked: boolean;
  onClose: () => void;
  onToggleBookmark: () => void;
  onAddToCart: (item: CartItem) => void;
}

export default function ProductDetails({
  product,
  isBookmarked,
  onClose,
  onToggleBookmark,
  onAddToCart,
}: ProductDetailsProps) {
  // Config state
  const [selectedColor, setSelectedColor] = useState<DeviceColor>(product.colors[0]);
  const [selectedStorage, setSelectedStorage] = useState<ConfigOption>(product.storage[0]);
  const [selectedRAM, setSelectedRAM] = useState<ConfigOption>(product.ram[0] || { size: 'Standard', priceBump: 0 });
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'highlights'>('overview');
  const [addedToCart, setAddedToCart] = useState(false);

  // Auto reset state on product change
  useEffect(() => {
    setSelectedColor(product.colors[0]);
    setSelectedStorage(product.storage[0]);
    setSelectedRAM(product.ram[0] || { size: 'Standard', priceBump: 0 });
    setQuantity(1);
    setAddedToCart(false);
  }, [product]);

  // Dynamic price calculation
  const calculatedPrice = product.price + selectedStorage.priceBump + (selectedRAM?.priceBump || 0);

  const handleAddToCart = () => {
    const item: CartItem = {
      id: `${product.id}-${selectedColor.name.replace(/\s+/g, '')}-${selectedStorage.size.replace(/\s+/g, '')}-${selectedRAM?.size.replace(/\s+/g, '')}`,
      product,
      quantity,
      selectedColor,
      selectedStorage,
      selectedRAM,
      itemPrice: calculatedPrice,
    };

    onAddToCart(item);
    setAddedToCart(true);
    setTimeout(() => {
      setAddedToCart(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-md flex items-center justify-center p-2 sm:p-4">
      {/* Backdrop cover click away */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Main dialog box */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.95 }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className="relative bg-white w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden z-10 border border-gray-100 flex flex-col md:flex-row max-h-[92vh] md:max-h-[85vh]"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-gray-100/90 hover:bg-gray-200 text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Color Preview & Gallery */}
        <div className="w-full md:w-1/2 bg-gray-50/70 p-6 sm:p-8 flex flex-col justify-between items-center relative border-b md:border-b-0 md:border-r border-gray-100 overflow-y-auto no-scrollbar">
          
          <div className="w-full flex justify-between items-center z-10 mb-4">
            <span className="font-mono text-[11px] font-bold tracking-widest text-indigo-600 uppercase bg-indigo-50 px-2.5 py-1 rounded-md">
              {product.brand} custom laboratory
            </span>
            <button
              onClick={onToggleBookmark}
              className={`p-2 rounded-full border cursor-pointer ${
                isBookmarked 
                  ? 'bg-red-500 border-red-500 text-white shadow-md' 
                  : 'bg-white border-gray-200 text-gray-500 hover:text-red-500 hover:bg-gray-50'
              }`}
            >
              <Heart className={`w-4 h-4 ${isBookmarked ? 'fill-white' : ''}`} />
            </button>
          </div>

          {/* Interactive device render framing with CSS Hue shift */}
          <div className="w-full h-64 sm:h-80 flex items-center justify-center relative my-4">
            <motion.div
              key={selectedColor.name}
              initial={{ scale: 0.9, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="max-h-full max-w-full flex items-center justify-center p-4 relative"
            >
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                style={{
                  filter: selectedColor.hueShift ? `hue-rotate(${selectedColor.hueShift}deg) saturate(1.1)` : 'none',
                  transform: 'translateZ(0)' // Hardware acceleration
                }}
                className="max-h-60 sm:max-h-72 max-w-full object-contain drop-shadow-2xl transition-all duration-300"
              />
            </motion.div>

            {/* Simulated background color portal */}
            <div 
              className="absolute inset-0 -z-10 rounded-full blur-3xl opacity-10"
              style={{ backgroundColor: selectedColor.hex }}
            />
          </div>

          {/* Mini Finish details */}
          <div className="w-full text-center z-10 mt-auto">
            <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">
              Physical Outer Finish
            </p>
            <h4 className="font-display font-bold text-gray-800 text-base mt-0.5">
              {selectedColor.name}
            </h4>
            
            {/* Swatch Picker */}
            <div className="flex justify-center gap-3 mt-3">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`w-7 h-7 rounded-full flex items-center justify-center relative border cursor-pointer transition-transform ${
                    selectedColor.name === color.name ? 'border-indigo-600 scale-110 shadow-md shadow-indigo-100' : 'border-gray-200 hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                >
                  {selectedColor.name === color.name && (
                    <Check className={`w-3.5 h-3.5 ${
                      // White checkmark for dark color, dark checkmark for light color
                      ['#F5F5F5', '#F0E6D2', '#E3E4E6', '#D2D3D5', '#E5E8EB', '#E6E6FA', '#D2F1D2'].includes(color.hex)
                        ? 'text-gray-800' 
                        : 'text-white'
                    }`} />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Customizer Details & Actions */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-full">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">{product.brand}</span>
              <span className="text-xs font-mono text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded-sm">{product.category}</span>
            </div>
            
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-gray-900 mt-1 leading-tight">
              {product.name}
            </h2>

            {/* Ratings and Reviews count */}
            <div className="flex items-center gap-2 mt-2">
              <div className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-gray-700 font-mono mt-0.5">{product.rating}</span>
              <span className="text-xs text-gray-400 font-sans">({product.reviewsCount} customer reviews)</span>
            </div>

            {/* Dynamic Price Display */}
            <div className="mt-4 flex items-baseline gap-3">
              <motion.span
                key={calculatedPrice}
                initial={{ scale: 0.9, opacity: 0.5 }}
                animate={{ scale: 1, opacity: 1 }}
                className="font-display font-black text-3xl text-indigo-600"
              >
                ${calculatedPrice}
              </motion.span>
              <span className="text-xs text-gray-400 font-mono">Includes custom selections</span>
            </div>

            {/* Custom Interactive Tabs */}
            <div className="flex border-b border-gray-100 mt-6 gap-6 text-sm font-sans">
              {(['overview', 'specs', 'highlights'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2 font-medium capitalize cursor-pointer relative transition-colors ${
                    activeTab === tab ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-700'
                  }`}
                >
                  {activeTab === tab && (
                    <motion.div
                      layoutId="details-active-tab-indicator"
                      className="absolute bottom-0 inset-x-0 h-0.5 bg-indigo-600 rounded-full"
                    />
                  )}
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            <div className="py-4">
              <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans"
                  >
                    {product.description}
                    
                    {/* Key features bar */}
                    <div className="mt-4 p-3.5 bg-gray-50 rounded-xl border border-gray-100 flex items-start gap-2.5">
                      <ShieldAlert className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                      <div>
                        <h5 className="font-semibold text-gray-800 text-xs font-sans">Full Device Protection</h5>
                        <p className="text-[11px] text-gray-500 mt-0.5">
                          Every purchase comes with a 1-year official brand hardware warranty and 14 days of no-questions-asked premium returns.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'specs' && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                  >
                    <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100/50 flex flex-col">
                      <span className="text-[10px] font-mono text-gray-400 uppercase">Screen & Display</span>
                      <span className="text-xs font-semibold text-gray-800 mt-0.5 font-sans leading-tight">{product.specs.screen}</span>
                    </div>
                    <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100/50 flex flex-col">
                      <span className="text-[10px] font-mono text-gray-400 uppercase">Processor Chip</span>
                      <span className="text-xs font-semibold text-gray-800 mt-0.5 font-sans leading-tight">{product.specs.processor}</span>
                    </div>
                    {product.specs.camera && (
                      <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100/50 flex flex-col">
                        <span className="text-[10px] font-mono text-gray-400 uppercase">Camera Optics</span>
                        <span className="text-xs font-semibold text-gray-800 mt-0.5 font-sans leading-tight">{product.specs.camera}</span>
                      </div>
                    )}
                    {product.specs.graphics && (
                      <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100/50 flex flex-col">
                        <span className="text-[10px] font-mono text-gray-400 uppercase">Graphics Engine</span>
                        <span className="text-xs font-semibold text-gray-800 mt-0.5 font-sans leading-tight">{product.specs.graphics}</span>
                      </div>
                    )}
                    <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100/50 flex flex-col">
                      <span className="text-[10px] font-mono text-gray-400 uppercase">Battery & Power</span>
                      <span className="text-xs font-semibold text-gray-800 mt-0.5 font-sans leading-tight">{product.specs.battery}</span>
                    </div>
                    <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100/50 flex flex-col">
                      <span className="text-[10px] font-mono text-gray-400 uppercase">Weight & Mass</span>
                      <span className="text-xs font-semibold text-gray-800 mt-0.5 font-sans leading-tight">{product.specs.weight}</span>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'highlights' && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="space-y-2 font-sans"
                  >
                    {product.highlights.map((hl, index) => (
                      <div key={index} className="flex items-center gap-2.5 text-xs text-gray-600">
                        <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className="leading-tight">{hl}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Custom Configuration Specs */}
            <div className="space-y-4 mt-4 border-t border-gray-100 pt-4">
              
              {/* Storage Selection */}
              <div>
                <label className="text-[11px] font-mono font-bold text-gray-400 uppercase tracking-widest block mb-2">
                  1. Storage capacity
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {product.storage.map((st) => (
                    <button
                      key={st.size}
                      onClick={() => setSelectedStorage(st)}
                      className={`px-4 py-2.5 rounded-xl border cursor-pointer font-sans text-xs transition-all flex justify-between items-center gap-2 ${
                        selectedStorage.size === st.size 
                          ? 'border-indigo-600 bg-indigo-50/50 text-indigo-700 font-semibold' 
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      <span>{st.size}</span>
                      {st.priceBump > 0 && (
                        <span className="text-[10px] font-mono text-indigo-600">
                          +${st.priceBump}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Memory (RAM) Selection - Smartphones often have optional RAM, laptops have distinct options */}
              {product.ram && product.ram.length > 0 && (
                <div>
                  <label className="text-[11px] font-mono font-bold text-gray-400 uppercase tracking-widest block mb-2">
                    2. Memory (RAM) specifications
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {product.ram.map((rm) => (
                      <button
                        key={rm.size}
                        onClick={() => setSelectedRAM(rm)}
                        className={`px-4 py-2.5 rounded-xl border cursor-pointer font-sans text-xs transition-all flex justify-between items-center gap-2 ${
                          selectedRAM.size === rm.size 
                            ? 'border-indigo-600 bg-indigo-50/50 text-indigo-700 font-semibold' 
                            : 'border-gray-200 text-gray-600 hover:border-gray-300'
                        }`}
                      >
                        <span>{rm.size}</span>
                        {rm.priceBump > 0 && (
                          <span className="text-[10px] font-mono text-indigo-600">
                            +${rm.priceBump}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Select */}
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-mono font-bold text-gray-400 uppercase tracking-widest">
                  3. Quantity
                </span>
                <div className="flex items-center border border-gray-200 rounded-xl bg-gray-50/50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1.5 font-bold hover:text-indigo-600 cursor-pointer text-gray-500"
                  >
                    -
                  </button>
                  <span className="px-3 font-mono font-bold text-sm text-gray-800">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="px-3 py-1.5 font-bold hover:text-indigo-600 cursor-pointer text-gray-500"
                  >
                    +
                  </button>
                </div>
                <span className="text-[10px] font-sans text-gray-400 font-medium">
                  ({product.stock} available units in regional hub)
                </span>
              </div>

            </div>
          </div>

          {/* Action CTA Block */}
          <div className="mt-8 border-t border-gray-100 pt-6 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <div className="flex-1 flex flex-col justify-center">
              <span className="text-[10px] font-sans font-medium text-gray-400 leading-none">Total configuration price</span>
              <span className="font-display font-extrabold text-2xl text-gray-900 mt-1">
                ${calculatedPrice * quantity}
              </span>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              className={`px-8 py-4 rounded-xl text-sm font-semibold font-sans flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-colors ${
                addedToCart 
                  ? 'bg-emerald-600 text-white shadow-emerald-100' 
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100'
              }`}
            >
              {addedToCart ? (
                <>
                  <Check className="w-4 h-4 animate-bounce" />
                  <span>Added to Cart!</span>
                </>
              ) : (
                <>
                  <span>Add to Shopping Bag</span>
                </>
              )}
            </motion.button>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
