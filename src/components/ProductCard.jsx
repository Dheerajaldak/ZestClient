import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ShoppingCart, Heart, Zap } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const ProductCard = ({ product }) => {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist, showToast } = useShop();
  const navigate = useNavigate();
  const isWishlisted = isInWishlist(product.id);

  const handleBuyNow = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    showToast(`${product.name} added to cart!`, 'cart', 2000);
    navigate('/cart');
  };

  const toggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted) {
      removeFromWishlist(product.id);
      showToast(`Removed from wishlist`, 'success', 2000);
    } else {
      addToWishlist(product);
      showToast(`Added to wishlist ❤️`, 'wishlist', 2000);
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    showToast(`${product.name} added to cart!`, 'cart', 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
      viewport={{ once: true }}
      className="group relative"
    >
      <Link to={`/product/${product.id}`} className="block rounded-2xl border border-gray-100 bg-white overflow-hidden hover:shadow-sm transition">
        <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/0 to-transparent opacity-100" />
          
          {/* Hover Actions */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-10">
            <div className="relative group/tooltip">
              <button 
                onClick={toggleWishlist}
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                className={`p-3 rounded-xl shadow-lg transition-all transform hover:scale-[1.03] active:scale-95 ${isWishlisted ? 'bg-red-500 text-white' : 'bg-white text-gray-700 hover:text-red-500'}`}
              >
                <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
              </button>
              <span className="absolute right-full mr-2 mt-0 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {isWishlisted ? "Remove" : "Wishlist"}
              </span>
            </div>
            <div className="relative group/tooltip">
              <button 
                onClick={handleAddToCart}
                aria-label="Add to cart"
                title="Add to cart"
                className="p-3 bg-white rounded-xl shadow-lg text-gray-800 hover:bg-blue-600 hover:text-white transition-all transform hover:scale-[1.03] active:scale-95"
              >
                <ShoppingCart size={18} />
              </button>
              <span className="absolute right-full mr-2 mt-0 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                Add to cart
              </span>
            </div>
            <div className="relative group/tooltip">
              <button 
                onClick={handleBuyNow}
                aria-label="Buy now"
                title="Buy now - Go to cart"
                className="p-3 bg-white rounded-xl shadow-lg text-gray-800 hover:bg-green-600 hover:text-white transition-all transform hover:scale-[1.03] active:scale-95"
              >
                <Zap size={18} />
              </button>
              <span className="absolute right-full mr-2 mt-0 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                Buy now
              </span>
            </div>
          </div>

          {/* Badges */}
          {product.isNew && (
            <span className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md text-gray-900 text-[11px] font-semibold px-3 py-1 rounded-full border border-white/60 shadow-sm">
              New
            </span>
          )}
        </div>

        <div className="p-5 space-y-2">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-[12px] font-semibold text-gray-500">
                {product.category || "Selected Piece"}
              </p>
              <h3 className="font-display text-base md:text-lg font-bold tracking-tight text-gray-900 group-hover:text-primary transition-colors leading-snug">
                {product.name}
              </h3>
            </div>
            <p className="font-display text-base md:text-lg font-extrabold text-gray-900">
              ₹{Number(product.price).toLocaleString()}
            </p>
          </div>
          
          <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">View details</span>
            <div className="w-10 h-10 rounded-xl bg-surface-soft border border-gray-100 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition">
              <ArrowUpRight size={16} />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
