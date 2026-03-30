import React from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const MenuItem = ({ item, index }) => {
  const { addToCart, removeFromCart, cart } = useCart();
  const cartItem = cart.find(i => i.dish === item.dish);
  const qty = cartItem ? cartItem.qty : 0;

  return (
    <motion.div 
        className="menu-item"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: index % 3 * 0.05 }}
        viewport={{ once: true }}
    >
      <img src={item.image} alt={item.dish} loading="lazy" />
      <div className="item-content">
        <div className="item-name">{item.dish}</div>
        <div className="item-price">₹{item.price}</div>
        
        <div className="stars">
            {[1,2,3,4].map(i => <Star key={i} size={12} fill="#FFC107" stroke="none" />)}
            <Star size={12} fill="#EEE" stroke="none" />
            <span style={{ fontSize: '10px', color: '#777', marginLeft: '6px' }}>4.0</span>
        </div>

        <div className="qty-controls">
            <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'center' }}>
                <button 
                    onClick={() => removeFromCart(item.dish)}
                    style={{ padding: '8px', background: 'white', color: 'black', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                    <Minus size={14} />
                </button>
                <span style={{ fontWeight: 800, fontSize: '1rem' }}>{qty}</span>
                <button 
                    onClick={() => addToCart(item)}
                    style={{ padding: '8px', background: 'white', color: 'black', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                    <Plus size={14} />
                </button>
            </div>
        </div>
      </div>
      
      <div style={{ 
          position: 'absolute', 
          bottom: '16px', 
          right: '16px', 
          background: 'var(--accent)', 
          padding: '4px 12px', 
          borderRadius: '12px', 
          fontSize: '10px', 
          fontWeight: 800 
      }}>
          25 min
      </div>
    </motion.div>
  );
};

export default MenuItem;
