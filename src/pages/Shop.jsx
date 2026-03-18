import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Filter, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Sidebar from '../components/Sidebar';
import ProductCard from '../components/ProductCard';
import { useShop } from '../context/ShopContext';

const Shop = () => {
  const { products } = useShop();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialCategory = queryParams.get('category') || 'All';
  const initialSearch = queryParams.get('search') || '';

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [priceRange, setPriceRange] = useState(10000);
  const [sortBy, setSortBy] = useState('featured');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    const category = queryParams.get('category');
    const search = queryParams.get('search');

    setActiveCategory(category || 'All');
    setSearchTerm(search || '');
  }, [location.search]);

  const filteredProducts = products.filter((product) => {
    const categoryMatch = activeCategory === 'All' || product.category === activeCategory;
    const priceMatch = product.price <= priceRange;
    const searchLower = searchTerm.toLowerCase().trim();
    const searchMatch =
      !searchLower ||
      product.name.toLowerCase().includes(searchLower) ||
      product.category.toLowerCase().includes(searchLower) ||
      (product.description && product.description.toLowerCase().includes(searchLower));

    return categoryMatch && priceMatch && searchMatch;
  });

  if (sortBy === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="min-h-screen bg-white font-base">
      <Navbar />
      <main className="pt-48 pb-24 px-4 md:px-12 max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div className="space-y-4">
            <p className="font-modern text-[10px] font-bold uppercase tracking-[0.4em] text-accent">Discover Excellence</p>
            <h1 className="font-modern text-5xl md:text-7xl font-bold tracking-tighter text-primary leading-none uppercase">
              The Collection
            </h1>
            {searchTerm && (
              <p className="text-sm text-gray-500">
                Showing results for <span className="font-semibold text-primary">"{searchTerm}"</span>
              </p>
            )}
          </div>
          <div className="flex items-center gap-4 md:gap-6">
            <button 
              onClick={() => setIsFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-accent transition-all"
            >
              <Filter size={14} /> Filters
            </button>
            <p className="hidden sm:block text-gray-400 text-sm font-medium">{filteredProducts.length} items found</p>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-b-2 border-primary/10 py-2 pr-4 md:pr-8 focus:outline-none focus:border-accent text-[10px] md:text-sm font-bold uppercase tracking-widest cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          <aside className="hidden lg:block lg:w-72 shrink-0 border-r border-gray-50 pr-8">
            <Sidebar 
              activeCategory={activeCategory} 
              setActiveCategory={setActiveCategory}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
            />
          </aside>

          {/* Mobile Filter Drawer */}
          <AnimatePresence>
            {isFilterOpen && (
              <>
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsFilterOpen(false)}
                  className="fixed inset-0 bg-black/60 z-110 backdrop-blur-sm lg:hidden"
                />
                <motion.div 
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  className="fixed top-0 left-0 h-full w-[85%] max-w-sm bg-white z-120 p-8 shadow-2xl lg:hidden overflow-y-auto"
                >
                  <div className="flex justify-between items-center mb-12">
                    <h2 className="text-2xl font-black font-display text-primary uppercase italic">Filters</h2>
                    <button onClick={() => setIsFilterOpen(false)} className="p-2 hover:text-accent transition-colors">
                      <X size={24} />
                    </button>
                  </div>
                  <Sidebar 
                    activeCategory={activeCategory} 
                    setActiveCategory={setActiveCategory}
                    priceRange={priceRange}
                    setPriceRange={setPriceRange}
                  />
                  <button 
                    onClick={() => setIsFilterOpen(false)}
                    className="w-full mt-12 py-4 bg-primary text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-accent transition-all"
                  >
                    Show Results
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
          
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-32 space-y-6 px-4"
              >
                <div className="space-y-3">
                  <p className="text-2xl font-bold text-gray-900">No products found</p>
                  <p className="text-gray-500 text-base max-w-md mx-auto">
                    Sorry! We couldn't find any products matching your filters. Try adjusting your search criteria.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                  <button 
                    onClick={() => { setActiveCategory('All'); setPriceRange(10000); }}
                    className="px-8 py-3 bg-primary text-white rounded-lg font-bold uppercase tracking-wider text-sm hover:bg-primary/90 transition-all"
                  >
                    Reset Filters
                  </button>
                  <button 
                    onClick={() => window.location.href = '/'}
                    className="px-8 py-3 bg-gray-100 text-primary rounded-lg font-bold uppercase tracking-wider text-sm hover:bg-gray-200 transition-all"
                  >
                    Back to Home
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Shop;
