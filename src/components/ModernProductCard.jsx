import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ShoppingCart, Heart, Zap } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const ModernProductCard = ({ product }) => {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useShop();
  const navigate = useNavigate();
  const isWishlisted = isInWishlist(product.id);

  const handleBuyNow = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    navigate('/cart');
  };

  const toggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
      viewport={{ once: true }}
      className="group relative"
    >
      <Link to={`/product/${product.id}`}>
        <div className="relative aspect-4/5 overflow-hidden bg-gray-100 rounded-lg">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Hover Actions */}
          <div className="absolute top-6 right-6 flex flex-col gap-3 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 z-10">
            <button 
              onClick={toggleWishlist}
              className={`p-3 rounded-full shadow-xl transition-all transform hover:scale-110 ${isWishlisted ? 'bg-accent text-white' : 'bg-white text-gray-400 hover:text-accent'}`}
            >
              <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
            </button>
            <button 
              onClick={handleAddToCart}
              className="p-3 bg-white rounded-full shadow-xl text-accent hover:bg-accent hover:text-white transition-all transform hover:scale-110"
            >
              <ShoppingCart size={20} />
            </button>
            <button 
              onClick={handleBuyNow}
              className="p-3 bg-white rounded-full shadow-xl text-primary hover:bg-primary hover:text-white transition-all transform hover:scale-110"
            >
              <Zap size={20} />
            </button>
          </div>
        </div>

        <div className="mt-8 space-y-2">
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              <p className="font-modern text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">
                {product.category}
              </p>
              <h3 className="font-modern text-2xl font-bold tracking-tight text-primary group-hover:text-accent transition-colors leading-none uppercase">
                {product.name}
              </h3>
            </div>
            <p className="font-modern text-xl font-bold text-accent">
              ₹{product.price}
            </p>
          </div>
          
          <div className="pt-4 border-t border-gray-100 flex items-center gap-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">Available Now</span>
            <div className="h-px flex-1 bg-gray-100 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out" />
            <ArrowUpRight size={20} className="text-primary" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ModernProductCard;
