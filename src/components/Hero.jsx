import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const slides = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=1600',
      tag: 'Festive Essentials',
      title: 'Make every celebration look premium.',
      subtitle: 'Backdrops, brass decor, pooja kits and return gifts — curated for weddings, housewarmings & festivals.',
      buttonText: 'Shop Now'
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg?auto=compress&cs=tinysrgb&w=1600',
      tag: 'New Arrivals',
      title: 'Backdrops that photograph beautifully.',
      subtitle: 'Premium finish, clean designs, and easy setup — perfect for home events and venues.',
      buttonText: 'Explore New'
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/1543762/pexels-photo-1543762.jpeg?auto=compress&cs=tinysrgb&w=1600',
      tag: 'Gifting',
      title: 'Gifts that feel thoughtful and premium.',
      subtitle: 'Return gifts, trays, and festive essentials — ready for bulk orders.',
      buttonText: 'Shop Gifts'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') goToPrevious();
      if (e.key === 'ArrowRight') goToNext();
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearInterval(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const goToNext = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const goToPrevious = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative overflow-hidden bg-black">
      
      {/* Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.img
            src={slides[currentSlide].image}
            alt=""
            className="w-full h-full object-cover"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 6, ease: "linear" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
          <div className="pt-14 md:pt-18 lg:pt-20 pb-16 md:pb-20 lg:pb-24 min-h-[560px] md:min-h-[640px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6 }}
                className="space-y-6 max-w-2xl"
              >
                
                {/* Tag */}
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-2 backdrop-blur">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  <span className="text-[12px] font-semibold text-white/80">
                    {slides[currentSlide].tag}
                  </span>
                </div>

                {/* Title */}
                <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] text-white tracking-tight">
                  {slides[currentSlide].title}
                </h1>

                {/* Subtitle */}
                <p className="text-base md:text-lg text-white/80 max-w-xl leading-relaxed">
                  {slides[currentSlide].subtitle}
                </p>

                {/* Button */}
                <div className="pt-3 flex flex-col sm:flex-row gap-3 sm:items-center">
                  <Link
                    to="/shop"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-accent text-primary-dark font-bold text-sm hover:brightness-95 active:scale-[0.99] transition"
                  >
                    {slides[currentSlide].buttonText} <ArrowRight size={16} />
                  </Link>
                  <Link
                    to="/shop?filter=bestseller"
                    className="inline-flex items-center justify-center px-7 py-4 rounded-xl bg-white/10 text-white font-semibold text-sm border border-white/15 hover:bg-white/15 transition"
                  >
                    View Bestsellers
                  </Link>
                </div>

                {/* Micro trust */}
                <div className="pt-6 flex flex-wrap gap-x-6 gap-y-2 text-white/70 text-sm">
                  <span>Free shipping above ₹999</span>
                  <span className="hidden sm:inline">•</span>
                  <span>Secure payments</span>
                  <span className="hidden sm:inline">•</span>
                  <span>Easy returns</span>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-6 right-4 sm:right-6 md:bottom-10 md:right-10 z-20 flex gap-3">
        <button
          onClick={goToPrevious}
          className="p-3 rounded-xl bg-white/10 text-white hover:bg-white/20 active:scale-95 transition border border-white/10"
          aria-label="Previous slide"
          title="Previous slide (← arrow key)"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={goToNext}
          className="p-3 rounded-xl bg-white/10 text-white hover:bg-white/20 active:scale-95 transition border border-white/10"
          aria-label="Next slide"
          title="Next slide (→ arrow key)"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-6 left-4 sm:left-6 md:bottom-10 md:left-10 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide ? 'bg-white w-10' : 'bg-white/30 w-2 hover:bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === currentSlide ? "true" : "false"}
          />
        ))}
      </div>

    </section>
  );
};

export default Hero;