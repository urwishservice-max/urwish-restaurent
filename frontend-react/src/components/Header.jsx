import React from 'react';
import { ShoppingBag, Bell, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header = ({ onCartClick }) => {
  const { cartCount } = useCart();

  return (
    <div className="header">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '100%', padding: '0 24px' }}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <Menu size={24} color="black" />
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
            <div id="cartIcon" onClick={onCartClick} style={{ position: 'relative' }}>
                <ShoppingBag size={20} color="black" />
                {cartCount > 0 && <span id="cartCount">{cartCount}</span>}
            </div>
            <div id="cartIcon">
                <Bell size={20} color="black" />
                <span id="cartCount" style={{ background: '#FFC107', top: '10px', right: '10px', width: '8px', height: '8px', border: 'none' }}></span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
