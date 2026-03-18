import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useShop } from '../context/ShopContext';

const Cart = () => {
  const { cart, cartTotal, removeFromCart, updateQuantity, clearCart, showToast } = useShop();

  const shipping = cartTotal > 999 ? 0 : 99;
  const total = cartTotal + shipping;

  return (
    <div className="min-h-screen bg-white font-base">
      <Navbar />
      
      <main className="pt-48 pb-24 px-4 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="space-y-4">
            <p className="font-modern text-[10px] font-bold uppercase tracking-[0.4em] text-accent">Review Your Choice</p>
            <h1 className="font-modern text-5xl md:text-7xl font-bold tracking-tighter text-primary leading-none uppercase">
              Shopping Bag
            </h1>
          </div>
          <p className="text-gray-400 text-sm font-medium">{cart.length} items in your bag</p>
        </div>

        {cart.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-32 space-y-8"
          >
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300">
              <ShoppingBag size={48} />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-primary">Your bag is empty</h2>
              <p className="text-gray-400 font-medium">Add some beautiful pieces to your collection.</p>
            </div>
            <Link to="/shop" className="inline-flex items-center gap-4 px-12 py-5 bg-primary text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-accent transition-all shadow-xl shadow-primary/10">
              Browse Collection <ArrowRight size={18} />
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-24">
            {/* Bag Items */}
            <div className="lg:col-span-2 space-y-12">
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.div 
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="flex flex-col sm:flex-row gap-8 pb-12 border-b border-gray-50 group"
                  >
                    <div className="w-full sm:w-48 aspect-4/5 bg-gray-50 rounded-2xl overflow-hidden shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between py-2">
                      <div className="space-y-4">
                        <div className="flex justify-between items-start">
                          <div className="space-y-1">
                            <p className="font-modern text-[10px] font-bold uppercase tracking-[0.2em] text-accent">{item.category}</p>
                            <h3 className="font-modern text-2xl font-bold text-primary uppercase leading-tight">{item.name}</h3>
                          </div>
                          <p className="font-modern text-2xl font-bold text-primary">₹{(item.price * item.quantity).toLocaleString()}</p>
                        </div>
                        <p className="text-gray-400 text-sm">Unit Price: ₹{item.price.toLocaleString()}</p>
                      </div>

                      <div className="flex items-center justify-between mt-8">
                        <div className="flex items-center border border-gray-100 rounded-full h-12">
                          <button 
                            onClick={() => {
                              updateQuantity(item.id, item.quantity - 1);
                              if (item.quantity > 1) {
                                showToast(`Quantity updated to ${item.quantity - 1}`, 'success', 1500);
                              }
                            }}
                            className="px-6 hover:text-accent font-bold transition-colors active:scale-75"
                            aria-label="Decrease quantity"
                          ><Minus size={14} /></button>
                          <span className="w-8 text-center font-bold" aria-live="polite">{item.quantity}</span>
                          <button 
                            onClick={() => {
                              updateQuantity(item.id, item.quantity + 1);
                              showToast(`Quantity updated to ${item.quantity + 1}`, 'success', 1500);
                            }}
                            className="px-6 hover:text-accent font-bold transition-colors active:scale-75"
                            aria-label="Increase quantity"
                          ><Plus size={14} /></button>
                        </div>
                        <button 
                          onClick={() => {
                            removeFromCart(item.id);
                            showToast(`${item.name} removed from cart`, 'success', 2000);
                          }}
                          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-400 hover:text-red-600 transition-colors active:scale-95"
                          aria-label={`Remove ${item.name} from cart`}
                        >
                          <Trash2 size={16} /> Remove
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              <button 
                onClick={() => {
                  if (window.confirm('Are you sure you want to clear your entire cart?')) {
                    clearCart();
                    showToast('Cart cleared', 'success', 2000);
                  }
                }}
                className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400 hover:text-red-500 transition-colors active:scale-95"
              >
                Clear Entire Bag
              </button>
            </div>

            {/* Summary */}
            <div className="space-y-10">
              <div className="bg-gray-50 rounded-3xl p-6 md:p-10 space-y-10">
                <h2 className="font-modern text-2xl font-bold text-primary uppercase tracking-tight">Order Summary</h2>
                
                <div className="space-y-6">
                  <div className="flex justify-between text-sm font-bold uppercase tracking-widest text-gray-400">
                    <span>Subtotal</span>
                    <span className="text-primary font-modern text-lg">₹{cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-bold uppercase tracking-widest">
                    <span className={shipping === 0 ? "text-green-600" : "text-gray-400"}>Shipping</span>
                    <span className={`font-modern text-lg ${shipping === 0 ? "text-green-600" : "text-primary"}`}>
                      {shipping === 0 ? (
                        <span className="flex items-center gap-1">
                          <span className="text-xs">✓ FREE</span>
                        </span>
                      ) : (
                        `₹${shipping}`
                      )}
                    </span>
                  </div>
                  {shipping === 0 && (
                    <p className="text-xs text-green-600 font-medium">Free shipping on orders above ₹999!</p>
                  )}
                  <div className="h-px bg-gray-200" />
                  <div className="flex justify-between text-sm font-bold uppercase tracking-widest text-primary">
                    <span className="text-xl">Grand Total</span>
                    <span className="text-2xl font-modern">₹{total.toLocaleString()}</span>
                  </div>
                </div>

                <button 
                  onClick={() => showToast("Proceeding to checkout...", "success", 2000)}
                  className="w-full h-16 bg-primary text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-accent transition-all shadow-2xl shadow-primary/20 flex items-center justify-center gap-4 active:scale-95"
                >
                  Proceed to Checkout <ArrowRight size={18} />
                </button>
              </div>

              <div className="px-6 space-y-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 text-center">
                  Secure checkout powered by Zest
                </p>
                <div className="flex justify-center gap-4 text-gray-300">
                  {/* Icon placeholders for payment methods */}
                  <div className="w-10 h-6 bg-gray-100 rounded" />
                  <div className="w-10 h-6 bg-gray-100 rounded" />
                  <div className="w-10 h-6 bg-gray-100 rounded" />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Cart;
