import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')) || []);
  const [restaurantId, setRestaurantId] = useState(localStorage.getItem('cartRestaurantId') || null);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('cartRestaurantId', restaurantId || "");
  }, [cart, restaurantId]);

  const addToCart = (item, rId) => {
    if (restaurantId && restaurantId !== rId) {
      if (!window.confirm("Adding items from a different restaurant will clear your current cart. Continue?")) {
        return;
      }
      setCart([{ ...item, qty: 1 }]);
      setRestaurantId(rId);
      return;
    }

    setRestaurantId(rId);
    setCart(prev => {
      const found = prev.find(i => i._id === item._id);
      if (found) {
        return prev.map(i => i._id === item._id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (itemId) => {
    setCart(prev => {
      const found = prev.find(i => i._id === itemId);
      if (found && found.qty > 1) {
        return prev.map(i => i._id === itemId ? { ...i, qty: i.qty - 1 } : i);
      }
      const newCart = prev.filter(i => i._id !== itemId);
      if (newCart.length === 0) setRestaurantId(null);
      return newCart;
    });
  };

  const clearCart = () => {
    setCart([]);
    setRestaurantId(null);
  };

  const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <CartContext.Provider value={{ cart, restaurantId, addToCart, removeFromCart, clearCart, total, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
