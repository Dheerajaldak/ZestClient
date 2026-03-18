import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';

const ProductSlider = ({ title, subtitle = "The Selection", products: initialProducts }) => {
  const products = initialProducts || [
    { id: 1, name: 'Premium Marigold Garland', price: '1,299', category: 'The Floral Collection', image: 'https://images.pexels.com/photos/10182441/pexels-photo-10182441.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { id: 2, name: 'Traditional Lotus Backdrop', price: '3,499', category: 'Minimalist Series', image: 'https://images.pexels.com/photos/16301262/pexels-photo-16301262.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { id: 3, name: 'Royal Brass Urli with Stand', price: '5,999', category: 'Artisanal Brass', image: 'https://images.pexels.com/photos/6185341/pexels-photo-6185341.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { id: 4, name: 'Artificial Mango Leaf Toran', price: '499', category: 'Modern Living', image: 'https://images.pexels.com/photos/10323363/pexels-photo-10323363.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { id: 5, name: 'Designer Haldi Props Kit', price: '2,199', category: 'Ceremonial Series', image: 'https://media.istockphoto.com/id/1314781157/photo/traditional-wedding-ceremony-in-hinduism-turmeric-in-plate-for-haldi-ceremony.jpg?s=1024x1024&w=is&k=20&c=zyoLPm0PH6SwmBDDaYEIAog-3FUKvwPcqxag7VLheSI=' },
    { id: 6, name: 'Handcrafted Jasmine Strings', price: '899', category: 'The Floral Collection', image: 'https://images.pexels.com/photos/14541258/pexels-photo-14541258.jpeg?auto=compress&cs=tinysrgb&w=800' }
  ];

  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 1.5 : scrollLeft + clientWidth / 1.5;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="space-y-4">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="font-modern text-[10px] font-bold uppercase tracking-[0.4em] text-primary"
            >
              {subtitle}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="font-modern text-4xl md:text-5xl font-bold tracking-tighter text-gray-900 leading-none"
            >
              {title}
            </motion.h2>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={() => scroll('left')} 
              className="group p-4 rounded-full border border-gray-100 hover:border-primary transition-all duration-500"
            >
              <ChevronLeft size={20} className="text-gray-400 group-hover:text-primary transition-colors" />
            </button>
            <button 
              onClick={() => scroll('right')} 
              className="group p-4 rounded-full border border-gray-100 hover:border-primary transition-all duration-500"
            >
              <ChevronRight size={20} className="text-gray-400 group-hover:text-primary transition-colors" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto pb-8 snap-x hide-scrollbar"
        >
          {products.map((product) => (
            <div key={product.id} className="min-w-[300px] md:min-w-[350px] snap-start">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSlider;
