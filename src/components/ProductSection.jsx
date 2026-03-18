import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const ProductSection = ({ title, subtitle = "Curated Selection", bgGray = false, products: initialProducts }) => {
  const products = initialProducts || [
    {
      id: 11,
      name: 'Vibrant Marigold Garland',
      category: 'The Floral Collection',
      price: '599',
      image: 'https://images.pexels.com/photos/10182441/pexels-photo-10182441.jpeg?auto=compress&cs=tinysrgb&w=800',
      rating: 5,
      reviews: 24,
      isNew: true
    },
    {
      id: 12,
      name: 'Lotus Backdrop Cutout Set',
      category: 'Minimalist Series',
      price: '1,299',
      image: 'https://images.pexels.com/photos/16301262/pexels-photo-16301262.jpeg?auto=compress&cs=tinysrgb&w=800',
      rating: 4,
      reviews: 18,
      isNew: false
    },
    {
      id: 13,
      name: 'Brass Kamatchi Vilakku',
      category: 'Artisanal Brass',
      price: '2,499',
      image: 'https://images.pexels.com/photos/6185341/pexels-photo-6185341.jpeg?auto=compress&cs=tinysrgb&w=800',
      rating: 5,
      reviews: 42,
      isNew: true
    },
    {
      id: 14,
      name: 'Traditional Door Toran',
      category: 'Modern Living',
      price: '349',
      image: 'https://images.pexels.com/photos/10323363/pexels-photo-10323363.jpeg?auto=compress&cs=tinysrgb&w=800',
      rating: 4,
      reviews: 12,
      isNew: false
    }
  ];

  return (
    <section className={`py-16 md:py-20 ${bgGray ? 'bg-surface-soft' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="mb-10 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <motion.p
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-sm font-semibold text-gray-500"
            >
              {subtitle}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              viewport={{ once: true }}
              className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900"
            >
              {title}
            </motion.h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-gray-200 bg-white hover:bg-white/70 transition text-sm font-semibold text-gray-900 w-full md:w-auto"
          >
            View all <ArrowRight size={16} className="text-gray-500" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
