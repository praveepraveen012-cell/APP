import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Scale, Smartphone, Laptop, Trash2, ArrowLeftRight, Check, CheckCircle2 } from 'lucide-react';
import { Product } from '../types';

interface ComparisonDrawerProps {
  products: Product[];
  isOpen: boolean;
  onClose: () => void;
  onRemove: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
}

export default function ComparisonDrawer({
  products,
  isOpen,
  onClose,
  onRemove,
  onSelectProduct,
}: ComparisonDrawerProps) {
  if (!isOpen) return null;

  // Maximum comparison is 3 products
  const maxProducts = 3;

  // Helpers to get relative visual metric values for the progress bars
  const getMaxPrice = () => Math.max(...products.map(p => p.price), 1);
  const getMinWeight = () => {
    const weights = products.map(p => {
      const match = p.specs.weight.match(/([0-9.]+)/);
      return match ? parseFloat(match[1]) : 2;
    });
    return Math.min(...weights, 1);
  };
  const getMaxBattery = () => {
    const batteries = products.map(p => {
      const match = p.specs.battery.match(/([0-9]+)\s*mAh/);
      if (match) return parseInt(match[1]);
      // If laptop (Whr), convert ~50Whr to ~4000mAh equivalent for relative bar rendering
      const whrMatch = p.specs.battery.match(/([0-9]+)\s*Whr/);
      return whrMatch ? parseInt(whrMatch[1]) * 80 : 4000;
    });
    return Math.max(...batteries, 1);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-40 flex items-end justify-center pointer-events-none">
        {/* Backdrop for click-away */}
        <div 
          className="fixed inset-0 bg-black/35 backdrop-blur-xs pointer-events-auto"
          onClick={onClose}
        />

        {/* Comparison Console Panel */}
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 26, stiffness: 180 }}
          className="bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-2xl rounded-t-3xl w-full max-w-6xl z-10 pointer-events-auto flex flex-col max-h-[80vh] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <ArrowLeftRight className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-display font-bold text-gray-900 text-sm sm:text-base">
                  Advanced Laboratory Specs Comparison
                </h3>
                <p className="text-[10px] sm:text-xs text-gray-500 font-sans">
                  Compare configurations, features, and benchmarks side-by-side.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold text-gray-400">
                {products.length} / {maxProducts} Selected
              </span>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Comparison Body */}
          <div className="overflow-x-auto overflow-y-auto p-6 no-scrollbar flex-1">
            {products.length === 0 ? (
              <div className="py-12 text-center flex flex-col items-center gap-3 text-gray-400">
                <Scale className="w-12 h-12 text-gray-300 stroke-1 animate-pulse" />
                <h4 className="font-display font-semibold text-gray-700 text-sm">No items in comparative slot</h4>
                <p className="text-xs max-w-sm font-sans">
                  Tap the comparison scales icon <Scale className="w-3.5 h-3.5 inline mx-0.5" /> on any smartphone or laptop product to initiate a side-by-side comparison.
                </p>
              </div>
            ) : (
              <div className="min-w-[650px] space-y-6">
                
                {/* 1. Device Cards Header Row */}
                <div className="grid grid-cols-4 gap-4 items-stretch">
                  <div className="flex flex-col justify-center pr-4">
                    <span className="font-display font-extrabold text-xl text-gray-900">Comparing</span>
                    <span className="text-xs text-indigo-600 font-mono font-semibold mt-1">
                      Specifications & Price
                    </span>
                  </div>

                  {Array.from({ length: 3 }).map((_, colIdx) => {
                    const product = products[colIdx];
                    if (!product) {
                      return (
                        <div 
                          key={`empty-${colIdx}`} 
                          className="border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center p-6 text-gray-400 h-40"
                        >
                          <Scale className="w-6 h-6 text-gray-200" />
                          <span className="text-[11px] font-sans font-medium mt-2">Available Slot</span>
                        </div>
                      );
                    }

                    return (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100 flex flex-col justify-between relative group"
                      >
                        <button
                          onClick={() => onRemove(product.id)}
                          className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-500 rounded-lg hover:bg-white/90 cursor-pointer shadow-xs"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        <div 
                          className="flex items-center gap-3 cursor-pointer"
                          onClick={() => onSelectProduct(product)}
                        >
                          <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center overflow-hidden border border-gray-100 shrink-0 p-1.5">
                            <img
                              src={product.image}
                              alt={product.name}
                              referrerPolicy="no-referrer"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                          <div className="min-w-0">
                            <span className="text-[9px] font-mono font-semibold text-gray-400 uppercase">
                              {product.brand}
                            </span>
                            <h4 className="font-sans font-bold text-xs text-gray-800 truncate leading-tight mt-0.5 group-hover:text-indigo-600">
                              {product.name}
                            </h4>
                            <p className="font-display font-black text-indigo-600 text-sm mt-0.5">
                              ${product.price}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 flex items-center justify-between text-[10px] font-sans text-gray-500">
                          <span className="capitalize">{product.category}</span>
                          <span className="bg-emerald-50 text-emerald-700 font-semibold px-2 py-0.5 rounded-md">
                            ★ {product.rating}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* 2. Specs Matrix Comparison Grid */}
                <div className="space-y-4 border-t border-gray-100 pt-6">
                  
                  {/* Category Specification */}
                  <div className="grid grid-cols-4 gap-4 items-center py-2.5 border-b border-gray-50 text-xs font-sans">
                    <span className="font-bold text-gray-500 uppercase tracking-wider text-[10px] font-mono">Category</span>
                    {Array.from({ length: 3 }).map((_, idx) => (
                      <div key={idx} className="text-gray-800 font-medium px-1">
                        {products[idx] ? (
                          <span className="inline-flex items-center gap-1.5 bg-gray-100/70 px-2 py-0.5 rounded-md text-[11px] font-medium capitalize">
                            {products[idx].category === 'smartphone' ? (
                              <Smartphone className="w-3 h-3 text-indigo-500" />
                            ) : (
                              <Laptop className="w-3 h-3 text-violet-500" />
                            )}
                            {products[idx].category}
                          </span>
                        ) : '—'}
                      </div>
                    ))}
                  </div>

                  {/* Processor Specification */}
                  <div className="grid grid-cols-4 gap-4 items-center py-2.5 border-b border-gray-50 text-xs font-sans">
                    <span className="font-bold text-gray-500 uppercase tracking-wider text-[10px] font-mono">Processor</span>
                    {Array.from({ length: 3 }).map((_, idx) => (
                      <div key={idx} className="text-gray-800 font-semibold px-1 leading-snug">
                        {products[idx] ? products[idx].specs.processor : '—'}
                      </div>
                    ))}
                  </div>

                  {/* Screen Display Specification */}
                  <div className="grid grid-cols-4 gap-4 items-center py-2.5 border-b border-gray-50 text-xs font-sans">
                    <span className="font-bold text-gray-500 uppercase tracking-wider text-[10px] font-mono">Screen Size</span>
                    {Array.from({ length: 3 }).map((_, idx) => (
                      <div key={idx} className="text-gray-600 px-1 text-[11px]">
                        {products[idx] ? products[idx].specs.screen : '—'}
                      </div>
                    ))}
                  </div>

                  {/* Extra Optics or Graphics Specification */}
                  <div className="grid grid-cols-4 gap-4 items-center py-2.5 border-b border-gray-50 text-xs font-sans">
                    <span className="font-bold text-gray-500 uppercase tracking-wider text-[10px] font-mono">Optics / GPU</span>
                    {Array.from({ length: 3 }).map((_, idx) => (
                      <div key={idx} className="text-gray-600 px-1 text-[11px] leading-tight">
                        {products[idx] ? (
                          products[idx].category === 'smartphone' 
                            ? products[idx].specs.camera 
                            : products[idx].specs.graphics || 'Integrated'
                        ) : '—'}
                      </div>
                    ))}
                  </div>

                  {/* Operating System Specification */}
                  <div className="grid grid-cols-4 gap-4 items-center py-2.5 border-b border-gray-50 text-xs font-sans">
                    <span className="font-bold text-gray-500 uppercase tracking-wider text-[10px] font-mono">OS Engine</span>
                    {Array.from({ length: 3 }).map((_, idx) => (
                      <div key={idx} className="text-gray-700 font-mono text-[11px] px-1">
                        {products[idx] ? products[idx].specs.os : '—'}
                      </div>
                    ))}
                  </div>

                  {/* Weight Specification with comparative meter */}
                  <div className="grid grid-cols-4 gap-4 items-center py-2.5 border-b border-gray-50 text-xs font-sans">
                    <span className="font-bold text-gray-500 uppercase tracking-wider text-[10px] font-mono">Weight (Lighter is Better)</span>
                    {Array.from({ length: 3 }).map((_, idx) => {
                      const product = products[idx];
                      if (!product) return <div key={idx} className="text-gray-400 px-1">—</div>;
                      
                      const match = product.specs.weight.match(/([0-9.]+)/);
                      const val = match ? parseFloat(match[1]) : 2;
                      const minW = getMinWeight();
                      // Calculate relative light percentage (lower weight = larger filled bar)
                      const pct = Math.max(25, Math.min(100, (minW / val) * 100));

                      return (
                        <div key={idx} className="px-1 flex flex-col gap-1">
                          <span className="font-medium text-gray-800">{product.specs.weight}</span>
                          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${pct}%` }}
                              className="h-full bg-sky-500 rounded-full"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Battery Capacity comparison with comparative bar */}
                  <div className="grid grid-cols-4 gap-4 items-center py-2.5 border-b border-gray-50 text-xs font-sans">
                    <span className="font-bold text-gray-500 uppercase tracking-wider text-[10px] font-mono">Battery / Energy</span>
                    {Array.from({ length: 3 }).map((_, idx) => {
                      const product = products[idx];
                      if (!product) return <div key={idx} className="text-gray-400 px-1">—</div>;
                      
                      const maxB = getMaxBattery();
                      const match = product.specs.battery.match(/([0-9]+)\s*mAh/);
                      let val = 4000;
                      if (match) {
                        val = parseInt(match[1]);
                      } else {
                        const whrMatch = product.specs.battery.match(/([0-9]+)\s*Whr/);
                        if (whrMatch) val = parseInt(whrMatch[1]) * 80;
                      }
                      const pct = (val / maxB) * 100;

                      return (
                        <div key={idx} className="px-1 flex flex-col gap-1">
                          <span className="font-medium text-gray-800 truncate" title={product.specs.battery}>
                            {product.specs.battery}
                          </span>
                          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${pct}%` }}
                              className="h-full bg-emerald-500 rounded-full"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Pricing Comparison Bar chart */}
                  <div className="grid grid-cols-4 gap-4 items-center py-2.5 text-xs font-sans">
                    <span className="font-bold text-gray-500 uppercase tracking-wider text-[10px] font-mono">Price Index</span>
                    {Array.from({ length: 3 }).map((_, idx) => {
                      const product = products[idx];
                      if (!product) return <div key={idx} className="text-gray-400 px-1">—</div>;
                      
                      const maxP = getMaxPrice();
                      const pct = (product.price / maxP) * 100;

                      return (
                        <div key={idx} className="px-1 flex flex-col gap-1">
                          <span className="font-extrabold text-indigo-600 font-mono">${product.price}</span>
                          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${pct}%` }}
                              className="h-full bg-indigo-600 rounded-full"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                </div>

                {/* Footnotes checklist */}
                {products.length >= 2 && (
                  <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl flex items-center gap-2.5 text-xs text-emerald-800 font-sans">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>
                      Comparison ready! Review specifications, battery benchmarks and mass parameters to select the ideal workstation or smartphone for your workflows.
                    </span>
                  </div>
                )}

              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
