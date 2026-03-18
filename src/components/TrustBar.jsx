import React from 'react';
import { Truck, ShieldCheck, RefreshCcw, Headset } from 'lucide-react';
import { motion } from 'framer-motion';

const TrustBar = () => {
  const items = [
    {
      icon: <Truck size={24} weight="thin" />,
      title: 'Free Shipping',
      desc: 'On orders over ₹999'
    },
    {
      icon: <ShieldCheck size={24} weight="thin" />,
      title: 'Secure Payment',
      desc: 'Protected transactions'
    },
    {
      icon: <RefreshCcw size={24} weight="thin" />,
      title: 'Easy Returns',
      desc: '7-day replacement'
    },
    {
      icon: <Headset size={24} weight="thin" />,
      title: 'Expert Support',
      desc: '9 AM - 9 PM Assistance'
    }
  ];

  return (
    <div className="bg-white py-12 md:py-14 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.33, 1, 0.68, 1] }}
              viewport={{ once: true }}
              className="group rounded-2xl border border-gray-100 bg-surface-soft p-6 md:p-7 flex items-start gap-4 hover:bg-white hover:shadow-sm transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-accent group-hover:scale-[1.03] transition-transform duration-500 shrink-0">
                {item.icon}
              </div>
              <div className="space-y-1">
                <h4 className="font-display text-base font-bold text-primary">
                  {item.title}
                </h4>
                <p className="text-sm font-medium text-gray-500">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustBar;
