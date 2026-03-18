import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import CategoryGrid from '../components/CategoryGrid';
import ProductSection from '../components/ProductSection';
import ProductSlider from '../components/ProductSlider';
import TestimonialsSection from '../components/TestimonialsSection';
import NewsletterSection from '../components/NewsletterSection';
import Footer from '../components/Footer';
import { products } from '../constants/products';

const Home = () => {
  const trendingProducts = products.slice(3, 9);
  const newArrivals = products.slice(0, 4);
  const bestSellers = products.slice(0, 8);
  const featured = products.slice(0, 6);

  return (
    <div className='min-h-screen font-base selection:bg-primary selection:text-white'>
      <Navbar />
      <main className="pt-40 overflow-hidden bg-white">
        <Hero />
        <TrustBar />

        {/* Categories */}
        <CategoryGrid />

        {/* Featured */}
        <ProductSlider title="Featured Picks" subtitle="Handpicked for you" products={featured} />

        {/* Bestsellers */}
        <ProductSection
          title="Bestsellers"
          subtitle="Most Loved"
          bgGray
          products={bestSellers}
        />

        {/* Promotional Banner - Modernized */}
        <section className="py-16 md:py-20 px-4 md:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
              viewport={{ once: true }}
              className="relative min-h-[320px] md:min-h-[360px] rounded-3xl overflow-hidden border border-gray-100 bg-primary group"
            >
              <img 
                src="https://images.pexels.com/photos/169190/pexels-photo-169190.jpeg?auto=compress&cs=tinysrgb&w=1600" 
                className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-110 transition-transform duration-[2s]"
                alt="Banner Background"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-black/10" />
              <div className="absolute inset-0 flex flex-col items-start justify-center text-left p-8 md:p-12 lg:p-14 space-y-5 max-w-3xl">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  viewport={{ once: true }}
                  className="text-sm font-semibold text-white/85"
                >
                  Limited-time Festive Offers
                </motion.p>
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  viewport={{ once: true }}
                  className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white"
                >
                  Upgrade your decor with premium picks.
                </motion.h3>
                <p className="text-white/80 text-base leading-relaxed max-w-2xl">
                  Backdrops, pooja essentials, brass decor and return gifts — delivered safely and fast.
                </p>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  <Link to="/shop" className="px-7 py-4 bg-accent text-primary-dark text-sm font-bold rounded-xl hover:brightness-95 transition-all inline-flex items-center gap-3">
                    Shop the sale <ArrowRight size={18} />
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Secondary Collections */}
        <ProductSlider title="Trending Now" subtitle="Popular right now" products={trendingProducts} />
        
        <ProductSection title="New Arrivals" subtitle="Just launched" products={newArrivals} />

        <TestimonialsSection />

        <NewsletterSection />
        
      </main>
      <Footer />
    </div>
  )
}

export default Home;
