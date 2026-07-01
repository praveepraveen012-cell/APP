import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, CreditCard, Truck, Calendar, MapPin, ArrowRight, ShieldCheck, HelpCircle, Package, RefreshCw, Star, CheckCircle2 } from 'lucide-react';
import { CartItem, OrderDetails } from '../types';

interface CheckoutModalProps {
  cart: CartItem[];
  isOpen: boolean;
  discountCode: string;
  discountPct: number;
  shippingFee: number;
  onClose: () => void;
  onClearCart: () => void;
}

export default function CheckoutModal({
  cart,
  isOpen,
  discountCode,
  discountPct,
  shippingFee,
  onClose,
  onClearCart,
}: CheckoutModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1); // 1: Shipping, 2: Payment, 3: Confirmation, 4: Live tracking

  // Form states
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');

  // Payment states
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // Generated Order Details
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);

  // Live tracking timeline simulation state
  const [trackerActiveIndex, setTrackerActiveIndex] = useState(0);
  const [isSimulatingTracking, setIsSimulatingTracking] = useState(false);

  if (!isOpen) return null;

  // Calculators
  const subtotal = cart.reduce((acc, item) => acc + item.itemPrice * item.quantity, 0);
  const discountAmount = subtotal * (discountPct / 100);
  const salesTax = (subtotal - discountAmount) * 0.08;
  const total = subtotal - discountAmount + shippingFee + salesTax;

  // Form Validation
  const isShippingValid = fullName && email.includes('@') && address && city && zip;
  const isPaymentValid = cardNumber.length >= 16 && cardExpiry.includes('/') && cardCvv.length >= 3 && cardName;

  const handleNextToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (isShippingValid) {
      setStep(2);
    }
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (isPaymentValid) {
      const generatedId = `ORD-${Math.floor(100000 + Math.random() * 900000)}-US`;
      const dateStr = new Date().toLocaleString();

      const details: OrderDetails = {
        id: generatedId,
        items: [...cart],
        total: Math.round(total),
        customerName: fullName,
        email,
        address,
        city,
        zipCode: zip,
        status: 'confirmed',
        createdAt: dateStr,
        timeline: [
          { status: 'confirmed', title: 'Order Confirmed', description: 'Your custom configuration is saved. Invoice sent to your email.', timestamp: 'Just now', completed: true },
          { status: 'processing', title: 'Hardware Inspection', description: 'Chipset and screen QA diagnostics checks initiated at center.', timestamp: 'Pending simulation', completed: false },
          { status: 'shipped', title: 'Dispatched in Transit', description: 'Assigned to FedEx Express Air cargo flight.', timestamp: 'Pending simulation', completed: false },
          { status: 'delivered', title: 'Delivered Safely', description: 'Package signed and released at your doorstep.', timestamp: 'Pending simulation', completed: false },
        ]
      };

      setOrderDetails(details);
      setStep(3);
    }
  };

  // Trigger Logistics Simulation Loop
  const startLogisticsSimulation = () => {
    setIsSimulatingTracking(true);
    setStep(4);
    setTrackerActiveIndex(0);
  };

  // Automated tracking simulated stepping
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSimulatingTracking && trackerActiveIndex < 3) {
      interval = setTimeout(() => {
        setTrackerActiveIndex((prev) => {
          const next = prev + 1;
          if (orderDetails) {
            // Update tracking timeline items
            const updatedTimeline = [...orderDetails.timeline];
            updatedTimeline[next].completed = true;
            updatedTimeline[next].timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            
            // Set final status
            let finalStatus: 'confirmed' | 'processing' | 'shipped' | 'delivered' = 'processing';
            if (next === 1) finalStatus = 'processing';
            if (next === 2) finalStatus = 'shipped';
            if (next === 3) finalStatus = 'delivered';

            setOrderDetails({
              ...orderDetails,
              status: finalStatus,
              timeline: updatedTimeline
            });
          }
          return next;
        });
      }, 5000); // 5 seconds per transit state
    } else if (trackerActiveIndex === 3) {
      setIsSimulatingTracking(false);
    }
    return () => clearTimeout(interval);
  }, [isSimulatingTracking, trackerActiveIndex]);

  const handleCloseAndReset = () => {
    onClearCart();
    onClose();
  };

  // Format Card Number (space every 4 digits)
  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  // Detect card brand logo
  const getCardBrand = (num: string) => {
    if (num.startsWith('4')) return 'Visa';
    if (/^5[1-5]/.test(num)) return 'Mastercard';
    if (/^3[47]/.test(num)) return 'Amex';
    return 'Credit Card';
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-md flex items-center justify-center p-2 sm:p-4">
      {/* Backdrop cover click away */}
      <div className="fixed inset-0" onClick={step < 3 ? onClose : undefined} />

      {/* Main Container */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.95 }}
        className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden z-10 border border-gray-100 flex flex-col md:flex-row max-h-[95vh]"
      >
        {/* Left Column: Flow Details */}
        <div className="w-full md:w-3/5 p-6 sm:p-8 overflow-y-auto no-scrollbar">
          
          {/* Header Stepper Indicator */}
          {step < 3 && (
            <div className="flex items-center gap-4 mb-6 font-sans">
              <div className="flex items-center gap-1.5 text-xs">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono font-bold ${
                  step === 1 ? 'bg-indigo-600 text-white' : 'bg-emerald-100 text-emerald-800'
                }`}>
                  {step > 1 ? <Check className="w-3.5 h-3.5" /> : '1'}
                </span>
                <span className={step === 1 ? 'font-semibold text-indigo-600' : 'text-gray-400'}>Shipping</span>
              </div>
              <div className="h-px bg-gray-200 flex-1" />
              <div className="flex items-center gap-1.5 text-xs">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono font-bold ${
                  step === 2 ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-400'
                }`}>
                  2
                </span>
                <span className={step === 2 ? 'font-semibold text-indigo-600' : 'text-gray-400'}>Secure Payment</span>
              </div>
            </div>
          )}

          {/* STEP 1: SHIPPING FORM */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div>
                <h3 className="font-display font-extrabold text-gray-900 text-xl">Where should we deliver?</h3>
                <p className="text-xs text-gray-500 font-sans mt-0.5">Please provide your domestic shipping credentials below.</p>
              </div>

              <form onSubmit={handleNextToPayment} className="space-y-3.5 font-sans">
                <div className="flex flex-col gap-1 text-xs">
                  <label className="font-bold text-gray-600">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Jennifer Lawrence"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-hidden focus:border-indigo-500 font-sans text-xs bg-gray-50/20"
                  />
                </div>

                <div className="flex flex-col gap-1 text-xs">
                  <label className="font-bold text-gray-600">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="jenny.lawrence@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-hidden focus:border-indigo-500 font-sans text-xs bg-gray-50/20"
                  />
                </div>

                <div className="flex flex-col gap-1 text-xs">
                  <label className="font-bold text-gray-600">Full Shipping Address</label>
                  <input
                    type="text"
                    required
                    placeholder="128 Tech Avenue, Suite 404"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-hidden focus:border-indigo-500 font-sans text-xs bg-gray-50/20"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1 text-xs">
                    <label className="font-bold text-gray-600">City</label>
                    <input
                      type="text"
                      required
                      placeholder="San Francisco"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-hidden focus:border-indigo-500 font-sans text-xs bg-gray-50/20"
                    />
                  </div>

                  <div className="flex flex-col gap-1 text-xs">
                    <label className="font-bold text-gray-600">Zip / Postal Code</label>
                    <input
                      type="text"
                      required
                      placeholder="94107"
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-hidden focus:border-indigo-500 font-sans text-xs bg-gray-50/20"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                  <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Double-checked logistics</span>
                  </div>

                  <button
                    type="submit"
                    disabled={!isShippingValid}
                    className={`px-5 py-3 rounded-xl text-xs font-semibold font-sans flex items-center gap-1.5 cursor-pointer shadow-lg transition-colors ${
                      isShippingValid 
                        ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100' 
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
                    }`}
                  >
                    <span>Proceed to Secure Payment</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* STEP 2: PAYMENT & CARD VISUALIZER */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div>
                <h3 className="font-display font-extrabold text-gray-900 text-xl">Billing & Payment</h3>
                <p className="text-xs text-gray-500 font-sans mt-0.5">Your payment credentials are processed securely using bank-grade gateways.</p>
              </div>

              {/* CARD VISUALIZER GRAPHICS */}
              <div className="perspective-1000 my-4 flex justify-center">
                <motion.div
                  animate={{ rotateY: isCardFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="w-full max-w-sm h-48 rounded-2xl p-5 text-white flex flex-col justify-between shadow-xl relative preserve-3d"
                  style={{
                    background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #4338ca 100%)'
                  }}
                >
                  {/* FRONT OF THE CARD */}
                  <div className="absolute inset-0 p-5 flex flex-col justify-between backface-hidden z-10">
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-sans font-medium text-indigo-200 tracking-wider">AURA SECURE SYSTEM</span>
                        <div className="w-8 h-6 bg-amber-400/80 rounded-md mt-1 border border-amber-300" />
                      </div>
                      <span className="font-display font-black tracking-tight text-sm italic">
                        {getCardBrand(cardNumber)}
                      </span>
                    </div>

                    <div className="font-mono text-base tracking-widest text-indigo-50 mt-3 text-center">
                      {cardNumber || '•••• •••• •••• ••••'}
                    </div>

                    <div className="flex justify-between items-end mt-2">
                      <div className="flex flex-col">
                        <span className="text-[7px] text-indigo-300 font-sans uppercase">Card Holder</span>
                        <span className="text-xs font-semibold tracking-wide uppercase truncate max-w-[180px]">
                          {cardName || 'JENNIFER LAWRENCE'}
                        </span>
                      </div>
                      <div className="flex flex-col text-right">
                        <span className="text-[7px] text-indigo-300 font-sans uppercase">Expires</span>
                        <span className="text-xs font-semibold font-mono">
                          {cardExpiry || 'MM/YY'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* BACK OF THE CARD */}
                  <div 
                    className="absolute inset-0 p-5 flex flex-col justify-between backface-hidden"
                    style={{ transform: 'rotateY(180deg)' }}
                  >
                    <div className="w-full h-8 bg-gray-900 absolute left-0 top-6" />
                    
                    <div className="flex items-center gap-2 mt-12 bg-indigo-50 text-gray-800 p-1 rounded-sm w-3/4">
                      <div className="w-full h-6 border border-indigo-200 border-dashed" />
                      <span className="font-mono text-xs font-bold text-gray-800 px-1 italic">
                        {cardCvv || '•••'}
                      </span>
                    </div>

                    <div className="flex justify-between items-end text-[7px] text-indigo-200 font-sans tracking-wide">
                      <span>Secure authorization strip. Not valid unless signed.</span>
                      <span>CVV</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* CARD FORM */}
              <form onSubmit={handleCompleteOrder} className="space-y-3 font-sans">
                <div className="flex flex-col gap-1 text-xs">
                  <label className="font-bold text-gray-600">Cardholder Name</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Jennifer Lawrence"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    onFocus={() => setIsCardFlipped(false)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-hidden focus:border-indigo-500 font-sans text-xs bg-gray-50/20"
                  />
                </div>

                <div className="flex flex-col gap-1 text-xs">
                  <label className="font-bold text-gray-600">Card Number</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      maxLength={19}
                      placeholder="4000 1234 5678 9010"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      onFocus={() => setIsCardFlipped(false)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-hidden focus:border-indigo-500 font-sans text-xs bg-gray-50/20 pl-10"
                    />
                    <CreditCard className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1 text-xs">
                    <label className="font-bold text-gray-600">Expiration Date</label>
                    <input
                      type="text"
                      required
                      maxLength={5}
                      placeholder="MM/YY"
                      value={cardExpiry}
                      onChange={(e) => {
                        let val = e.target.value.replace(/[^0-9]/g, '');
                        if (val.length > 2) {
                          val = val.substring(0, 2) + '/' + val.substring(2, 4);
                        }
                        setCardExpiry(val);
                      }}
                      onFocus={() => setIsCardFlipped(false)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-hidden focus:border-indigo-500 font-sans text-xs bg-gray-50/20"
                    />
                  </div>

                  <div className="flex flex-col gap-1 text-xs">
                    <label className="font-bold text-gray-600">CVV / Security Code</label>
                    <input
                      type="password"
                      required
                      maxLength={4}
                      placeholder="123"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/g, ''))}
                      onFocus={() => setIsCardFlipped(true)}
                      onBlur={() => setIsCardFlipped(false)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-hidden focus:border-indigo-500 font-sans text-xs bg-gray-50/20"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs text-gray-500 hover:text-gray-800 font-semibold cursor-pointer"
                  >
                    ← Back to Shipping
                  </button>

                  <button
                    type="submit"
                    disabled={!isPaymentValid}
                    className={`px-5 py-3 rounded-xl text-xs font-semibold font-sans flex items-center gap-1.5 cursor-pointer shadow-lg transition-colors ${
                      isPaymentValid 
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-100' 
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
                    }`}
                  >
                    <span>Securely Complete Order</span>
                    <Check className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* STEP 3: ORDER CONFIRMED */}
          {step === 3 && orderDetails && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 space-y-5 font-sans"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                <Check className="w-8 h-8 animate-bounce" />
              </div>

              <div>
                <h3 className="font-display font-extrabold text-gray-900 text-2xl">Order Placed Successfully!</h3>
                <p className="text-xs text-gray-500 font-sans mt-1">
                  Thank you for shopping at Electro Aura. Your order has been registered in our distribution hubs.
                </p>
              </div>

              <div className="bg-gray-50 rounded-2xl p-4 text-left border border-gray-100 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-400 font-mono">Invoice Reference</span>
                  <span className="font-mono font-bold text-gray-800">{orderDetails.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 font-mono">Customer Consignee</span>
                  <span className="font-medium text-gray-800">{orderDetails.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 font-mono">Delivery Address</span>
                  <span className="font-medium text-gray-800 truncate max-w-[200px]">{orderDetails.address}, {orderDetails.city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 font-mono">Billing Grand Total</span>
                  <span className="font-mono font-bold text-indigo-600">${orderDetails.total}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 space-y-3">
                {/* Simulated Delivery trigger button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={startLogisticsSimulation}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-indigo-100 cursor-pointer"
                >
                  <Truck className="w-4 h-4 animate-pulse" />
                  <span>Launch Live Drone Delivery Tracker</span>
                </motion.button>

                <button
                  onClick={handleCloseAndReset}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
                >
                  Done, Return to Catalog
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: LIVE DISPATCH LOGISTICS SIMULATION */}
          {step === 4 && orderDetails && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 font-sans"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <div>
                  <h3 className="font-display font-extrabold text-gray-900 text-lg">Aura Live Drone Dispatch Tracker</h3>
                  <p className="text-[10px] text-indigo-600 font-mono font-bold mt-0.5">ORDER ID: {orderDetails.id}</p>
                </div>
                
                {isSimulatingTracking ? (
                  <span className="bg-amber-50 text-amber-700 border border-amber-100 px-2.5 py-1 rounded-full text-[10px] font-semibold flex items-center gap-1">
                    <RefreshCw className="w-3 h-3 animate-spin" /> In Transit
                  </span>
                ) : (
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-2.5 py-1 rounded-full text-[10px] font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Package Delivered
                  </span>
                )}
              </div>

              {/* Progress visual mapping line */}
              <div className="relative pt-6 pb-2">
                <div className="absolute left-4 top-1/2 -translate-y-1.5 right-4 h-1 bg-gray-100 rounded-full">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(trackerActiveIndex / 3) * 100}%` }}
                    className="h-full bg-indigo-600 rounded-full"
                    transition={{ duration: 0.5 }}
                  />
                </div>

                <div className="relative flex justify-between">
                  {orderDetails.timeline.map((item, index) => {
                    const isActive = index === trackerActiveIndex;
                    const isCompleted = index <= trackerActiveIndex;

                    return (
                      <div key={item.status} className="flex flex-col items-center">
                        <motion.div
                          animate={{
                            scale: isActive ? 1.25 : 1,
                            backgroundColor: isCompleted ? '#4f46e5' : '#f3f4f6',
                            color: isCompleted ? '#ffffff' : '#9ca3af',
                          }}
                          className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs relative z-10 shadow-md"
                        >
                          {index < trackerActiveIndex ? <Check className="w-4 h-4" /> : index + 1}
                        </motion.div>
                        <span className={`text-[10px] font-semibold mt-2 ${
                          isActive ? 'text-indigo-600' : 'text-gray-500'
                        }`}>
                          {item.title}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ACTIVE TIMELINE TRANSIT ANNOTATION CARD */}
              <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100/50 flex gap-3">
                <Package className="w-6 h-6 text-indigo-600 shrink-0 mt-0.5 animate-bounce" />
                <div>
                  <h4 className="font-semibold text-gray-900 text-xs">
                    {orderDetails.timeline[trackerActiveIndex].title}
                  </h4>
                  <p className="text-xs text-gray-500 mt-0.5 leading-normal">
                    {orderDetails.timeline[trackerActiveIndex].description}
                  </p>
                  <p className="text-[10px] text-gray-400 font-mono mt-2">
                    Updated: {orderDetails.timeline[trackerActiveIndex].timestamp}
                  </p>
                </div>
              </div>

              {/* Speed up simulator */}
              {isSimulatingTracking && (
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-100/50 flex items-center justify-between">
                  <span className="text-[10px] text-amber-700 font-sans font-semibold">
                    Simulation auto-steps every 5 seconds. Want it immediately?
                  </span>
                  <button
                    onClick={() => {
                      if (trackerActiveIndex < 3) {
                        setTrackerActiveIndex((prev) => {
                          const next = prev + 1;
                          const updatedTimeline = [...orderDetails.timeline];
                          updatedTimeline[next].completed = true;
                          updatedTimeline[next].timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                          
                          let finalStatus: 'confirmed' | 'processing' | 'shipped' | 'delivered' = 'processing';
                          if (next === 1) finalStatus = 'processing';
                          if (next === 2) finalStatus = 'shipped';
                          if (next === 3) finalStatus = 'delivered';

                          setOrderDetails({
                            ...orderDetails,
                            status: finalStatus,
                            timeline: updatedTimeline
                          });
                          return next;
                        });
                      }
                    }}
                    className="bg-amber-600 text-white hover:bg-amber-700 font-sans font-bold text-[10px] px-3 py-1.5 rounded-lg cursor-pointer"
                  >
                    Speed up ⚡
                  </button>
                </div>
              )}

              <div className="pt-4 border-t border-gray-100">
                <button
                  onClick={handleCloseAndReset}
                  className="w-full bg-gray-900 hover:bg-black text-white py-3 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Close & Back to Showcase Catalog
                </button>
              </div>
            </motion.div>
          )}

        </div>

        {/* Right Column: Checkout Invoice Panel (Summary of items) */}
        <div className="w-full md:w-2/5 bg-gray-50/70 p-6 sm:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-gray-100 overflow-y-auto max-h-[40vh] md:max-h-full">
          <div>
            <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest block mb-4">
              Review Configuration ({cart.reduce((acc, i) => acc + i.quantity, 0)} Items)
            </span>

            <div className="space-y-3.5 max-h-60 overflow-y-auto no-scrollbar pr-1">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-2.5 items-center justify-between text-xs font-sans">
                  <div className="flex gap-2 items-center min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center p-1 border border-gray-100 shrink-0">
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
                    <div className="min-w-0">
                      <h5 className="font-bold text-gray-800 truncate text-[11px]">{item.product.name}</h5>
                      <p className="text-[9px] text-gray-400 font-mono mt-0.5">{item.selectedColor.name} | {item.selectedStorage.size}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono text-gray-400 text-[10px]">{item.quantity}x</span>
                    <p className="font-mono font-bold text-gray-800">${item.itemPrice * item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 mt-6 pt-4 space-y-2 text-xs text-gray-500 font-sans">
              <div className="flex justify-between">
                <span>Total Items List Subtotal</span>
                <span className="font-mono text-gray-800">${subtotal}</span>
              </div>
              {discountPct > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Applied Discount ({discountPct}%)</span>
                  <span className="font-mono">-${discountAmount.toFixed(0)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping & Freight</span>
                <span className="font-mono text-gray-800">{shippingFee === 0 ? 'FREE' : `$${shippingFee}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Sales Tax (8%)</span>
                <span className="font-mono text-gray-800">${salesTax.toFixed(0)}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-4 mt-6">
            <div className="flex justify-between items-baseline text-sm text-gray-900 font-bold font-sans">
              <span>Grand Billing Invoice</span>
              <span className="font-display font-black text-indigo-600 text-lg sm:text-xl">
                ${total.toFixed(0)}
              </span>
            </div>
            <div className="mt-2.5 p-3 rounded-xl bg-indigo-50/50 text-[10px] text-indigo-700 font-sans leading-relaxed">
              * Charged securely in USD. Invoices and real-time transit dispatch details are instantly mirrored.
            </div>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
