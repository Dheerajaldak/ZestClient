import React, { useState, useEffect, useRef } from 'react';
import { Search, ShoppingCart, User, Menu, X, Phone, Heart, Globe, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const navCategories = [
  {
    name: 'Backdrops & Wall Decor',
    sub: [
      { name: 'Traditional Backdrop Panels' },
      { name: 'Lotus Theme Backdrops' },
      { name: 'Backdrop Cloths' },
      { name: 'Foam Board Cutouts' },
      { name: 'Flexi Mats' }
    ]
  },
  {
    name: 'Pooja Articles',
    sub: [
      { name: 'Traditional Brass Lamps' },
      { name: 'Diyas & Deepams' },
      { name: 'Pooja Thali Sets' },
      { name: 'Idols & Statues' },
      { name: 'Brass Trishulams' }
    ]
  },
  {
    name: 'Brass Collection',
    sub: [
      { name: 'Brass Urli Bowls' },
      { name: 'Brass Hanging Bells' },
      { name: 'Brass Shiv Lingams' }
    ]
  },
  {
    name: 'German Silver',
    sub: [
      { name: 'Silver Plated Trays' },
      { name: 'Silver Bowls' },
      { name: 'Return Gift Sets' }
    ]
  },
  {
    name: 'Decoration Essentials',
    sub: [
      { name: 'Fabric Garlands (Gajra)' },
      { name: 'Mango Leaf Torans' },
      { name: 'Floral Strings' }
    ]
  },
  {
    name: 'Return Gifts',
    sub: [
      { name: 'Jute Bags' },
      { name: 'Potli Bags' },
      { name: 'Decorative Gift Boxes' }
    ]
  }
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [mobileSubExpanded, setMobileSubExpanded] = useState(null);
  const lastScrollY = useRef(0);
  const { cartCount, cartTotal, wishlist } = useShop();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      // Keep the navbar visible at the top
      if (currentY <= 0) {
        setIsVisible(true);
      }

      // Small movements should not toggle the navbar
      if (Math.abs(delta) < 10) {
        lastScrollY.current = currentY;
        return;
      }

      setIsScrolled(currentY > 20);

      // Scroll down -> hide, scroll up -> show
      if (delta > 0 && currentY > 120) {
        setIsVisible(false);
      } else if (delta < 0) {
        setIsVisible(true);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
      {/* Top Info Bar */}
      <div className="bg-primary text-white py-2 px-6 md:px-12 flex justify-between items-center text-[10px] md:text-xs">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5"><Phone size={12} /> +91 999 999 9999</span>
          <span className="hidden md:flex items-center gap-1.5"><Globe size={12} /> English</span>
        </div>
        <div className="font-medium tracking-wide text-center px-4 text-xs">
          FREE SHIPPING ON ORDERS ABOVE ₹999 | FESTIVE SALE IS LIVE!
        </div>
        <div className="hidden md:flex items-center gap-4">
          <Link to="/track-order" className="hover:text-accent transition-colors">Track Order</Link>
          <Link to="/support" className="hover:text-accent transition-colors">Support</Link>
        </div>
      </div>

      {/* Main Glass Navbar */}
      <div className={`transition-all duration-500 border-b border-white/10 ${
        isScrolled ? 'bg-primary/95 backdrop-blur-xl py-2' : 'bg-primary/80 backdrop-blur-md py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between gap-8">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-3 cursor-pointer group shrink-0">
            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-primary-dark font-black text-xl font-display shadow-lg group-hover:rotate-12 transition-transform duration-500">Z</div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-black font-display text-white tracking-tight leading-none">Zest</span>
              <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-accent">Enterprise</span>
            </div>
          </Link>

          {/* Desktop Search */}
          <div className="hidden lg:flex flex-1 max-w-xl relative group">
            <input 
              type="text" 
              placeholder="Search for premium decor..." 
              className="w-full bg-white/10 border border-white/20 rounded-full py-2.5 px-6 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:bg-white/20 transition-all"
              aria-label="Search products"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  navigate(`/shop?search=${e.target.value}`);
                }
              }}
            />
            <button 
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-accent p-1.5 rounded-full text-primary-dark hover:scale-110 transition-transform active:scale-95"
              aria-label="Search"
            >
              <Search size={18} />
            </button>
          </div>

          {/* Nav Actions */}
          <div className="flex items-center gap-2 md:gap-6 text-white">
            <div className="hidden md:flex items-center gap-6 text-sm font-medium tracking-wide mr-4">
              <Link to="/shop" className="hover:text-accent transition-colors">Shop All</Link>
              <Link to="/shop?filter=bestseller" className="hover:text-accent transition-colors">Bestsellers</Link>
            </div>
            
            <Link to="/wishlist" className="p-2 hover:bg-white/10 rounded-full transition-colors relative group" aria-label="Wishlist">
              <Heart size={22} />
              {wishlist.length > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-1.5 right-1.5 w-5 h-5 bg-accent rounded-full border-2 border-primary text-[9px] flex items-center justify-center text-primary-dark font-bold"
                >
                  {wishlist.length}
                </motion.span>
              )}
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                Wishlist ({wishlist.length})
              </span>
            </Link>
            
            <button 
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
              aria-label="Account menu"
            >
              <User size={22} />
            </button>

            <Link to="/cart" className="ml-1 flex items-center gap-2.5 bg-accent text-primary-dark px-5 py-2 rounded-full font-bold text-sm shadow-lg shadow-accent/20 hover:scale-105 active:scale-95 transition-all" aria-label={`Shopping cart with ${cartCount} items`}>
              <div className="relative">
                <ShoppingCart size={18} />
                {cartCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 w-5 h-5 bg-white rounded-full text-[9px] flex items-center justify-center font-bold text-accent"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </div>
              <span className="hidden sm:inline font-semibold">₹{cartTotal.toLocaleString()}</span>
            </Link>

            <button className="lg:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
              <Menu size={28} />
            </button>
          </div>
        </div>

        {/* Categories Bar (Desktop) */}
        {!isScrolled && (
          <div className="hidden lg:flex justify-center items-center gap-8 py-3 mt-2 border-t border-white/5">
            {navCategories.map((cat, idx) => (
              <div 
                key={idx}
                className="relative group py-2"
                onMouseEnter={() => setActiveDropdown(idx)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="hover:text-accent transition-colors flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.15em] text-white/70 whitespace-nowrap">
                  {cat.name} <ChevronDown size={10} className={`transition-transform duration-300 ${activeDropdown === idx ? 'rotate-180 text-accent' : ''}`} />
                </button>
                
                {/* Dropdown Menu */}
                <AnimatePresence>
                  {activeDropdown === idx && (
                    <motion.div 
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 w-64 pt-2 z-100"
                    >
                      <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-3 flex flex-col gap-1 overflow-visible">
                        <div className="absolute top-0 left-0 w-full h-1 gradient-accent"></div>
                        {cat.sub.map((sub, sIdx) => (
                          <div key={sIdx} className="relative group/sub">
                            {typeof sub === 'string' || !sub.sub ? (
                              <Link 
                                to={`/shop?category=${encodeURIComponent(typeof sub === 'string' ? sub : sub.name)}`}
                                className="px-4 py-2.5 text-[13px] font-semibold text-gray-700 hover:bg-primary/5 hover:text-primary rounded-xl transition-all flex items-center gap-2 group/item"
                              >
                                <span className="w-1.5 h-1.5 bg-accent rounded-full opacity-0 group-hover/item:opacity-100 transition-opacity"></span>
                                {typeof sub === 'string' ? sub : sub.name}
                              </Link>
                            ) : (
                              <>
                                <button className="w-full px-4 py-2.5 text-[13px] font-semibold text-gray-700 hover:bg-primary/5 hover:text-primary rounded-xl transition-all flex items-center justify-between group/item">
                                  <div className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 bg-accent rounded-full opacity-100"></span>
                                    {sub.name}
                                  </div>
                                  <ChevronDown size={14} className="-rotate-90 group-hover/sub:rotate-0 transition-transform" />
                                </button>
                                {/* Nested Sub-menu */}
                                <div className="hidden group-hover/sub:flex flex-col absolute left-full top-0 w-48 ml-2 bg-white rounded-xl shadow-xl border border-gray-100 p-2 z-110">
                                  {sub.sub.map((subSub, ssIdx) => (
                                    <Link 
                                      key={ssIdx} 
                                      to={`/shop?category=${encodeURIComponent(subSub)}`}
                                      className="px-3 py-2 text-[12px] font-medium text-gray-600 hover:bg-primary/5 hover:text-primary rounded-lg transition-all"
                                    >
                                      {subSub}
                                    </Link>
                                  ))}
                                </div>
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-primary/98 z-100 flex flex-col p-6 md:p-12 lg:hidden overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-8">
              <Link to="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-primary-dark font-black text-xl font-display">Z</div>
                <span className="text-2xl font-black font-display text-white">Zest</span>
              </Link>
              <button onClick={() => setIsOpen(false)} className="p-2 text-white/70 hover:text-white transition-colors"><X size={32} /></button>
            </div>

            {/* Mobile Search */}
            <div className="mb-10 relative">
              <input 
                type="text" 
                placeholder="Search collection..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all font-bold uppercase tracking-widest"
              />
              <Search size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/30" />
            </div>
            
            <div className="flex flex-col gap-4">
              <div className="pb-4 mb-4 border-b border-white/10">
                <Link to="/shop" className="text-[10px] uppercase tracking-[0.3em] font-black text-accent mb-6 block" onClick={() => setIsOpen(false)}>Shop All Products</Link>
                <div className="flex flex-col gap-6 text-xl font-bold text-white font-display">
                  {navCategories.map((cat, idx) => (
                    <div key={idx} className="flex flex-col">
                      <button 
                        onClick={() => setMobileExpanded(mobileExpanded === idx ? null : idx)}
                        className="flex items-center justify-between group hover:text-accent transition-colors"
                      >
                        {cat.name}
                        <ChevronDown className={`transition-transform duration-300 ${mobileExpanded === idx ? 'rotate-180 text-accent' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {mobileExpanded === idx && (
                          <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden flex flex-col gap-4 mt-4 pl-4 border-l border-white/10"
                          >
                            {cat.sub.map((sub, sIdx) => (
                              <div key={sIdx} className="flex flex-col gap-2">
                                {typeof sub === 'string' || !sub.sub ? (
                                  <Link 
                                    to={`/shop?category=${encodeURIComponent(typeof sub === 'string' ? sub : sub.name)}`} 
                                    onClick={() => setIsOpen(false)}
                                    className="text-base font-medium text-white/60 hover:text-accent transition-colors"
                                  >
                                    {typeof sub === 'string' ? sub : sub.name}
                                  </Link>
                                ) : (
                                  <>
                                    <button 
                                      onClick={() => setMobileSubExpanded(mobileSubExpanded === sIdx ? null : sIdx)}
                                      className="flex justify-between items-center text-base font-medium text-white/60 hover:text-accent transition-colors"
                                    >
                                      {sub.name}
                                      <ChevronDown size={16} className={`transition-transform ${mobileSubExpanded === sIdx ? 'rotate-180' : ''}`} />
                                    </button>
                                    {mobileSubExpanded === sIdx && (
                                      <div className="flex flex-col gap-3 pl-4 py-2 text-sm text-white/40">
                                        {sub.sub.map((subSub, ssIdx) => (
                                          <Link 
                                            key={ssIdx} 
                                            to={`/shop?category=${encodeURIComponent(subSub)}`}
                                            onClick={() => setIsOpen(false)}
                                            className="hover:text-accent transition-colors"
                                          >
                                            {subSub}
                                          </Link>
                                        ))}
                                      </div>
                                    )}
                                  </>
                                )}
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                  <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-accent transition-colors">Home</Link>
                  <Link to="/shop" onClick={() => setIsOpen(false)} className="hover:text-accent transition-colors">New Arrivals</Link>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-4">
              <button className="w-full bg-accent text-primary-dark py-4 rounded-xl font-bold text-lg">Sign In</button>
              <Link to="/cart" className="w-full border border-white/20 text-white py-4 rounded-xl font-bold text-lg text-center" onClick={() => setIsOpen(false)}>
                My Cart ({cartCount}) - ₹{cartTotal.toLocaleString()}
              </Link>
              <Link to="/wishlist" className="w-full border border-white/20 text-white py-4 rounded-xl font-bold text-lg text-center" onClick={() => setIsOpen(false)}>
                My Wishlist ({wishlist.length})
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
