import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag, Plus, Minus, ArrowRight, Percent, Tag, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';

interface SidebarCartProps {
  cart: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onTriggerCheckout: (discountCode: string, discountPct: number, shippingFee: number) => void;
}

export default function SidebarCart({
  cart,
  isOpen,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onTriggerCheckout,
}: SidebarCartProps) {
  // Promo code configurations
  const [promoInput, setPromoInput] = useState('');
  const [activePromo, setActivePromo] = useState<{ code: string; pct: number } | null>(null);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  if (!isOpen) return null;

  // Calculators
  const subtotal = cart.reduce((acc, item) => acc + item.itemPrice * item.quantity, 0);
  
  // Custom Shipping (Free over $1000 or with special code)
  const isFreeShipping = subtotal > 1000 || activePromo?.code === 'FREESHIP';
  const shippingFee = cart.length === 0 ? 0 : (isFreeShipping ? 0 : 15);

  const discountPercent = activePromo ? activePromo.pct : 0;
  const discountAmount = subtotal * (discountPercent / 100);
  
  const salesTaxRate = 0.08; // 8% tax
  const salesTax = (subtotal - discountAmount) * salesTaxRate;
  
  const grandTotal = subtotal - discountAmount + shippingFee + salesTax;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');
    const code = promoInput.trim().toUpperCase();

    if (code === 'TECH10') {
      setActivePromo({ code: 'TECH10', pct: 10 });
      setPromoSuccess('Promo "TECH10" Applied! 10% Discount subtracted.');
      setPromoInput('');
    } else if (code === 'AURA20') {
      setActivePromo({ code: 'AURA20', pct: 20 });
      setPromoSuccess('Promo "AURA20" Applied! Special 20% off.');
      setPromoInput('');
    } else if (code === 'FREESHIP') {
      setActivePromo({ code: 'FREESHIP', pct: 0 }); // handled separately
      setPromoSuccess('Promo "FREESHIP" Applied! Free ground shipping activated.');
      setPromoInput('');
    } else {
      setPromoError('Invalid promo code. Try "TECH10" or "AURA20"!');
    }
  };

  const handleRemovePromo = () => {
    setActivePromo(null);
    setPromoSuccess('');
    setPromoError('');
  };

  const handleCheckoutClick = () => {
    onTriggerCheckout(activePromo?.code || '', discountPercent, shippingFee);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/50 backdrop-blur-xs cursor-pointer"
        />

        <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-gray-900 text-base">
                  Your Custom Shopping Bag
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 no-scrollbar space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 gap-3">
                  <ShoppingBag className="w-16 h-16 text-gray-200 stroke-1" />
                  <h4 className="font-display font-semibold text-gray-700 text-sm">Shopping bag is empty</h4>
                  <p className="text-xs max-w-xs font-sans">
                    Configure your high-end mobile phone or developer laptop to add custom setups to the active order drawer.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence mode="popLayout">
                    {cart.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                        className="flex items-center gap-3.5 p-3 rounded-2xl border border-gray-100 bg-gray-50/50 relative group"
                      >
                        {/* Remove button */}
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-500 rounded-lg hover:bg-white cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>

                        {/* Image wrapper */}
                        <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center border border-gray-100 shrink-0 p-1">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            referrerPolicy="no-referrer"
                            style={{
                              filter: item.selectedColor.hueShift ? `hue-rotate(${item.selectedColor.hueShift}deg)` : 'none'
                            }}
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>

                        {/* Content details */}
                        <div className="min-w-0 flex-1">
                          <h4 className="font-sans font-bold text-xs text-gray-800 truncate leading-snug">
                            {item.product.name}
                          </h4>
                          
                          {/* Config summary details */}
                          <div className="flex flex-wrap gap-1 mt-1">
                            <span className="text-[9px] font-mono font-medium text-gray-500 bg-white border border-gray-100 px-1.5 py-0.5 rounded-sm">
                              Finish: {item.selectedColor.name}
                            </span>
                            <span className="text-[9px] font-mono font-medium text-gray-500 bg-white border border-gray-100 px-1.5 py-0.5 rounded-sm">
                              SSD: {item.selectedStorage.size}
                            </span>
                            {item.selectedRAM && item.selectedRAM.size !== 'Standard' && (
                              <span className="text-[9px] font-mono font-medium text-gray-500 bg-white border border-gray-100 px-1.5 py-0.5 rounded-sm">
                                RAM: {item.selectedRAM.size}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center justify-between mt-2.5">
                            {/* Quantity adjustments */}
                            <div className="flex items-center border border-gray-200/85 rounded-lg bg-white">
                              <button
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                className="px-2 py-0.5 hover:text-indigo-600 font-bold cursor-pointer text-gray-400 text-xs"
                              >
                                <Minus className="w-2.5 h-2.5" />
                              </button>
                              <span className="px-2 font-mono text-xs font-semibold text-gray-700">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                className="px-2 py-0.5 hover:text-indigo-600 font-bold cursor-pointer text-gray-400 text-xs"
                              >
                                <Plus className="w-2.5 h-2.5" />
                              </button>
                            </div>

                            {/* Item calculated price */}
                            <span className="font-mono text-xs font-bold text-gray-800">
                              ${item.itemPrice * item.quantity}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Sticky summary and discount inputs */}
            {cart.length > 0 && (
              <div className="border-t border-gray-100 p-6 bg-gray-50/50 space-y-4">
                
                {/* Promo Code Input */}
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 absolute left-3 top-3.5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Promo Code (TECH10 / AURA20)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 rounded-xl border border-gray-200 focus:outline-hidden focus:border-indigo-500 font-sans text-xs bg-white uppercase"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-gray-800 text-white hover:bg-gray-900 px-4 py-2 rounded-xl text-xs font-semibold font-sans transition-colors cursor-pointer shrink-0"
                  >
                    Apply
                  </button>
                </form>

                {/* Promo Notifications */}
                {promoError && (
                  <p className="text-[10px] text-red-500 font-sans font-medium">{promoError}</p>
                )}
                {promoSuccess && (
                  <div className="bg-emerald-50 border border-emerald-100 p-2.5 rounded-xl flex items-center justify-between text-[11px] text-emerald-800 font-sans">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Percent className="w-3.5 h-3.5 text-emerald-600" />
                      {promoSuccess}
                    </span>
                    <button
                      onClick={handleRemovePromo}
                      className="text-emerald-600 hover:text-emerald-900 font-bold cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                )}

                {/* Invoice Totals */}
                <div className="space-y-2 border-t border-gray-100 pt-3 text-xs text-gray-600 font-sans">
                  <div className="flex justify-between">
                    <span>Cart Subtotal</span>
                    <span className="font-mono text-gray-800">${subtotal}</span>
                  </div>
                  
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-medium">
                      <span className="flex items-center gap-1">
                        Applied Promo Discount ({discountPercent}%)
                      </span>
                      <span className="font-mono">-${discountAmount.toFixed(0)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Estimated Shipping</span>
                    <span className="font-mono text-gray-800">
                      {shippingFee === 0 ? 'FREE' : `$${shippingFee}`}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>Calculated Sales Tax (8%)</span>
                    <span className="font-mono text-gray-800">${salesTax.toFixed(0)}</span>
                  </div>

                  <div className="flex justify-between border-t border-gray-200 pt-3 text-sm text-gray-900 font-bold">
                    <span className="font-display">Estimated Grand Total</span>
                    <span className="font-mono text-indigo-600 text-base">
                      ${grandTotal.toFixed(0)}
                    </span>
                  </div>
                </div>

                {/* Secure checkout info */}
                <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-400 font-sans py-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Fully encrypted 256-bit Secure Gateway Checkout</span>
                </div>

                {/* Checkout Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCheckoutClick}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl text-sm font-semibold font-sans flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-100 transition-colors cursor-pointer"
                >
                  <span>Proceed to Safe Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
