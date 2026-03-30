import React from 'react';
import { ShoppingCart, User, Search, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center font-black text-2xl shadow-lg transform -rotate-12">U</div>
          <span className="font-black text-2xl tracking-tighter">UrWish</span>
        </Link>

        <div className="hidden md:flex items-center bg-gray-50 px-4 py-2 rounded-2xl gap-3 w-1/3 border border-gray-100">
          <Search className="text-gray-400 size-5" />
          <input 
            type="text" 
            placeholder="Search for restaurants, cuisine..." 
            className="bg-transparent border-none outline-none w-full text-sm font-medium"
          />
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center gap-2 text-sm font-medium text-gray-600">
            <MapPin className="size-4 text-primary" />
            <span>Chennai, India</span>
          </div>

          <Link to="/cart" className="relative group">
            <ShoppingCart className="size-6 text-gray-700 group-hover:text-primary transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm animate-bounce">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-4">
              {user.role === 'admin' && (
                <Link to="/admin" className="text-sm font-black text-primary hover:underline">Dashboard</Link>
              )}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center overflow-hidden">
                  <User className="size-5 text-gray-600" />
                </div>
                <button 
                  onClick={logout}
                  className="text-sm font-bold text-gray-500 hover:text-red-500 transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="btn-primary py-2 px-6 text-sm">Sign In</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
