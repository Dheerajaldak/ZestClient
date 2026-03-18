import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Ananya S.',
    location: 'Bengaluru',
    text: 'The lotus backdrop looked premium and photographed beautifully. Delivery was fast and the quality felt exactly like the pictures.',
    rating: 5,
    tag: 'Backdrop Panels'
  },
  {
    name: 'Rohit K.',
    location: 'Hyderabad',
    text: 'Brass items were solid and finishing was clean. Packed well, no dents. Great for gifting.',
    rating: 5,
    tag: 'Brass Collection'
  },
  {
    name: 'Meera P.',
    location: 'Chennai',
    text: 'Loved the festive essentials. Easy to add to cart and checkout. Support team helped me pick the right size.',
    rating: 4,
    tag: 'Decoration Essentials'
  }
];

const Rating = ({ value }) => (
  <div className="flex items-center gap-1">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        size={14}
        className={i < value ? 'text-accent fill-accent' : 'text-gray-200'}
      />
    ))}
  </div>
);

const TestimonialsSection = () => {
  return (
    <section className="py-28 bg-surface-soft border-y border-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16">
          <div className="space-y-4 max-w-2xl">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="font-modern text-[10px] font-bold uppercase tracking-[0.4em] text-primary"
            >
              Social Proof
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05 }}
              viewport={{ once: true }}
              className="font-modern text-4xl md:text-6xl font-bold tracking-tighter text-gray-900 leading-none"
            >
              Loved by customers across India
            </motion.h2>
            <p className="text-gray-500 text-sm md:text-base leading-relaxed">
              Premium finish, careful packing, and products that look great in real celebrations.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-7 shadow-sm w-full md:w-auto">
            <div className="flex items-center justify-between gap-10">
              <div className="space-y-1">
                <p className="font-modern text-3xl font-black tracking-tight text-primary">4.8</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-gray-400">
                  Avg. Rating
                </p>
              </div>
              <div className="space-y-2">
                <Rating value={5} />
                <p className="text-[11px] font-semibold text-gray-500">
                  Based on recent orders
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.33, 1, 0.68, 1] }}
              viewport={{ once: true }}
              className="group relative rounded-2xl border border-gray-100 bg-white p-7 md:p-8 hover:-translate-y-1 transition-transform duration-500"
            >
              <div className="absolute -top-4 right-6 w-10 h-10 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-black/5">
                <Quote size={18} />
              </div>

              <div className="flex items-center justify-between mb-5">
                <span className="text-[10px] font-black uppercase tracking-[0.35em] text-accent">
                  {t.tag}
                </span>
                <Rating value={t.rating} />
              </div>

              <p className="text-gray-600 leading-relaxed text-sm md:text-[15px]">
                “{t.text}”
              </p>

              <div className="mt-7 pt-6 border-t border-gray-50 flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="font-modern font-black uppercase tracking-[0.15em] text-[11px] text-primary">
                    {t.name}
                  </p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">
                    {t.location}
                  </p>
                </div>
                <div className="h-px w-10 bg-accent/30 group-hover:w-16 transition-all duration-700" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

