import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, Heart, ShoppingCart, AlertCircle, X } from 'lucide-react';

const Toast = ({ message, type = 'success', duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const icons = {
    success: <Check size={20} className="text-white" />,
    wishlist: <Heart size={20} className="text-white" fill="white" />,
    cart: <ShoppingCart size={20} className="text-white" />,
    error: <AlertCircle size={20} className="text-white" />
  };

  const bgColors = {
    success: 'bg-green-500',
    wishlist: 'bg-red-500',
    cart: 'bg-blue-600',
    error: 'bg-red-600'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, x: 20 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      exit={{ opacity: 0, y: 50, x: 20 }}
      transition={{ type: 'spring', stiffness: 400, damping: 40 }}
      className={`${bgColors[type]} text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 max-w-sm pointer-events-auto`}
    >
      {icons[type]}
      <span className="text-sm font-medium flex-1">{message}</span>
      <button
        onClick={onClose}
        className="ml-2 hover:bg-white/20 p-1 rounded transition"
      >
        <X size={16} />
      </button>
    </motion.div>
  );
};

export default Toast;
