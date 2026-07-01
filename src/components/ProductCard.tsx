import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Eye, Scale, Heart, ShoppingCart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isBookmarked: boolean;
  isInComparison: boolean;
  onSelect: () => void;
  onToggleBookmark: () => void;
  onToggleComparison: () => void;
  onQuickAdd: () => void;
}

export default function ProductCard({
  product,
  isBookmarked,
  isInComparison,
  onSelect,
  onToggleBookmark,
  onToggleComparison,
  onQuickAdd,
}: ProductCardProps) {
  // 3D Card Tilt Effect States
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    // Rotate maximum 12 degrees
    const factorX = 12;
    const factorY = 12;
    
    setRotateX(-(y / (box.height / 2)) * factorX);
    setRotateY((x / (box.width / 2)) * factorY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      animate={{
        rotateX,
        rotateY,
        scale: isHovered ? 1.02 : 1,
      }}
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      transition={{ type: 'spring', stiffness: 200, damping: 22 }}
      className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col justify-between cursor-pointer product-card-glow relative overflow-hidden h-[460px]"
    >
      {/* Badges Overlay */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5" style={{ transform: 'translateZ(20px)' }}>
        {product.featured && (
          <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white font-sans text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs">
            ⚡ Popular
          </span>
        )}
        {product.stock <= 10 && (
          <span className="bg-red-50 text-red-600 border border-red-100 font-sans text-[10px] font-semibold px-2.5 py-1 rounded-full">
            Only {product.stock} left
          </span>
        )}
      </div>

      {/* Floating quick tools */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-2" style={{ transform: 'translateZ(30px)' }}>
        {/* Wishlist toggle */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            e.stopPropagation();
            onToggleBookmark();
          }}
          className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all shadow-xs cursor-pointer ${
            isBookmarked 
              ? 'bg-red-500 border-red-500 text-white' 
              : 'bg-white/85 backdrop-blur-md border-gray-100 text-gray-500 hover:text-red-500'
          }`}
        >
          <Heart className={`w-4 h-4 ${isBookmarked ? 'fill-white' : ''}`} />
        </motion.button>

        {/* Compare toggle */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            e.stopPropagation();
            onToggleComparison();
          }}
          className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all shadow-xs cursor-pointer ${
            isInComparison 
              ? 'bg-indigo-600 border-indigo-600 text-white' 
              : 'bg-white/85 backdrop-blur-md border-gray-100 text-gray-500 hover:text-indigo-600'
          }`}
          title="Compare Product"
        >
          <Scale className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Product Image Area */}
      <div 
        onClick={onSelect}
        className="h-48 w-full flex items-center justify-center relative bg-gray-50/50 rounded-xl overflow-hidden p-4 group"
        style={{ transform: 'translateZ(10px)' }}
      >
        <motion.div
          animate={{ scale: isHovered ? 1.08 : 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-full h-full flex items-center justify-center"
        >
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="max-h-full max-w-full object-contain drop-shadow-xl"
          />
        </motion.div>

        {/* Dynamic Interactive Backdrop glow */}
        <div 
          className="absolute -bottom-12 inset-x-0 h-24 blur-2xl opacity-15 pointer-events-none transition-all duration-500"
          style={{ 
            background: `radial-gradient(circle, ${product.category === 'smartphone' ? '#c084fc' : '#6366f1'} 0%, transparent 70%)` 
          }}
        />

        {/* View Details Hover Mask */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-indigo-950/40 backdrop-blur-xs flex items-center justify-center gap-2 text-white"
        >
          <span className="font-sans font-semibold text-xs tracking-wide bg-indigo-600 py-2 px-4 rounded-xl shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <Eye className="w-3.5 h-3.5" /> Customize Build
          </span>
        </motion.div>
      </div>

      {/* Product Info Section */}
      <div className="mt-4 flex flex-col flex-1" onClick={onSelect}>
        <div className="flex items-center justify-between text-xs font-mono text-gray-400 uppercase tracking-widest">
          <span>{product.brand}</span>
          <span className="bg-gray-100 text-gray-600 font-sans font-medium px-2 py-0.5 rounded-md">
            {product.category}
          </span>
        </div>

        <h3 className="font-display font-bold text-gray-800 text-base leading-tight mt-1 group-hover:text-indigo-600 transition-colors">
          {product.name}
        </h3>

        {/* Ratings block */}
        <div className="flex items-center gap-1 mt-1.5">
          <div className="flex items-center text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-200'
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] font-semibold text-gray-600 mt-0.5 font-mono">
            {product.rating} ({product.reviewsCount})
          </span>
        </div>

        {/* Spec Highlight Snippet */}
        <p className="text-xs text-gray-500 line-clamp-2 mt-2 font-sans flex-grow leading-relaxed">
          {product.description}
        </p>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-[10px] font-mono text-gray-400 bg-gray-50 py-0.5 px-2 rounded-md truncate max-w-[150px]">
            {product.category === 'smartphone' ? product.specs.camera : product.specs.processor}
          </span>
          <span className="text-[10px] font-mono text-gray-400 bg-gray-50 py-0.5 px-2 rounded-md">
            {product.specs.weight}
          </span>
        </div>
      </div>

      {/* Footer / Pricing & CTA */}
      <div 
        className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between z-10" 
        style={{ transform: 'translateZ(15px)' }}
      >
        <div className="flex flex-col">
          <span className="text-[9px] font-sans font-medium text-gray-400 uppercase tracking-wider">
            Starting from
          </span>
          <span className="font-display font-black text-indigo-600 text-lg leading-none">
            ${product.price}
          </span>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={(e) => {
            e.stopPropagation();
            onQuickAdd();
          }}
          className="bg-indigo-600 text-white font-sans font-medium text-xs px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-100 cursor-pointer"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          <span>Quick Buy</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
