import React, { useState } from 'react';
import { X, Minus, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/api';

const Cart = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, addToCart, total, clearCart } = useCart();
  const { customer } = useAuth();
  const [tableNo, setTableNo] = useState('');

  const handlePlaceOrder = async () => {
    if (!tableNo) return alert('Please enter table number');
    if (cart.length === 0) return alert('Your cart is empty');

    try {
      const res = await orderService.placeOrder(customer.phone, tableNo, cart);
      if (res.data.status === 'ordered') {
        alert('Deliciousness is on its way!');
        clearCart();
        setTableNo('');
        onClose();
      }
    } catch (err) {
      alert('Order placement failed. Please try again.');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0,0,0,0.1)',
              backdropFilter: 'blur(20px)',
              zIndex: 1500
            }}
          />
          <motion.div
            id="cartContainer"
            className="open"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            style={{ display: 'flex' }}
          >
            <div className="cart-header">
              <h3 style={{ margin: 0 }}>My Basket</h3>
              <div 
                onClick={onClose} 
                style={{ 
                  cursor: 'pointer', 
                  width: '40px', 
                  height: '40px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  background: 'var(--bg-secondary)',
                  borderRadius: '12px'
                }}
              >
                <X size={20} />
              </div>
            </div>

            <div id="cartItems">
              {cart.length === 0 ? (
                <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  Your basket is empty.
                </div>
              ) : (
                cart.map((item, index) => (
                  <div key={index} className="cart-item">
                    <div style={{ flexGrow: 1 }}>
                      <strong style={{ display: 'block', marginBottom: '8px', fontSize: '1.1rem' }}>{item.dish}</strong>
                      <small style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>₹{item.price} / item</small>
                    </div>
                    <div className="qty-controls" style={{ width: '120px' }}>
                      <button onClick={() => removeFromCart(item.dish)} style={{ width: '30px', height: '30px' }}>
                        <Minus size={14} />
                      </button>
                      <span style={{ fontSize: '1rem' }}>{item.qty}</span>
                      <button onClick={() => addToCart(item)} style={{ width: '30px', height: '30px' }}>
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div id="cartTotal">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'Montserrat', fontWeight: 800, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>SUBTOTAL</span>
                <span style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: '2rem' }}>₹{total}</span>
              </div>
            </div>

            <div style={{ marginTop: '24px' }}>
                <input
                    value={tableNo}
                    onChange={(e) => setTableNo(e.target.value)}
                    placeholder="Table Number (e.g. 5)"
                />
                <button onClick={handlePlaceOrder} style={{ width: '100%' }}>Place Order</button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Cart;
