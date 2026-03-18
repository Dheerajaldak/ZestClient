import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ArrowRight, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { useShop } from '../context/ShopContext';

const Wishlist = () => {
  const { wishlist } = useShop();

  return (
    <div className="min-h-screen bg-white font-base">
      <Navbar />
      
      <main className="pt-48 pb-24 px-4 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="space-y-4">
            <p className="font-modern text-[10px] font-bold uppercase tracking-[0.4em] text-accent">Your Favorites</p>
            <h1 className="font-modern text-5xl md:text-7xl font-bold tracking-tighter text-primary leading-none uppercase">
              Wishlist
            </h1>
          </div>
          <p className="text-gray-400 text-sm font-medium">{wishlist.length} saved pieces</p>
        </div>

        {wishlist.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-32 space-y-8"
          >
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300">
              <Heart size={48} />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-primary">Your wishlist is empty</h2>
              <p className="text-gray-400 font-medium">Keep track of the pieces you love.</p>
            </div>
            <Link to="/shop" className="inline-flex items-center gap-4 px-12 py-5 bg-primary text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-accent transition-all shadow-xl shadow-primary/10">
              Discover Collections <ArrowRight size={18} />
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            <AnimatePresence>
              {wishlist.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Wishlist;
