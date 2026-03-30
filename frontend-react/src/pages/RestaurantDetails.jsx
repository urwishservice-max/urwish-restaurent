import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import AIChatbot from '../components/AIChatbot';
import { useCart } from '../context/CartContext';
import { Star, Clock, Info, ShoppingBag, Plus, Minus, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const RestaurantDetails = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const { cart, addToCart, removeFromCart, total } = useCart();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resRes, menuRes] = await Promise.all([
          axios.get(`http://localhost:5000/restaurants/${id}`),
          axios.get(`http://localhost:5000/menu/restaurant/${id}`)
        ]);
        setRestaurant(resRes.data);
        setMenu(menuRes.data);
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  const filteredMenu = menu.filter(item => 
    item.dish.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white pb-24">
      <Navbar />
      
      {/* Restaurant Header */}
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row gap-8 items-start border-b border-gray-100 pb-12 mb-12">
          <div className="w-full md:w-1/3 h-64 rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src={restaurant.image || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1000'} 
              alt={restaurant.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <h1 className="text-4xl font-black mb-2">{restaurant.name}</h1>
            <p className="text-gray-500 mb-6 font-medium">{restaurant.category?.join(", ")}</p>
            
            <div className="flex items-center gap-8">
              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-primary mb-1">
                  <Star className="size-5 fill-current" />
                  <span className="font-black text-xl">{restaurant.rating || "NEW"}</span>
                </div>
                <span className="text-[10px] uppercase tracking-widest font-black text-gray-400">Rating</span>
              </div>
              <div className="w-px h-10 bg-gray-100"></div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-black mb-1">
                  <Clock className="size-5" />
                  <span className="font-black text-xl">30 mins</span>
                </div>
                <span className="text-[10px] uppercase tracking-widest font-black text-gray-400">Delivery</span>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Section */}
        <div className="flex flex-col md:flex-row gap-12">
          {/* Menu Items */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-8 sticky top-24 bg-white py-4 z-10 transition-all">
              <h2 className="text-2xl font-black underline decoration-primary underline-offset-8">Our Menu</h2>
              <div className="bg-gray-100 p-2 rounded-xl flex items-center gap-2">
                <Search className="size-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search dishes..."
                  className="bg-transparent border-none outline-none text-sm font-bold"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-8">
              {filteredMenu.map((item) => {
                const cartItem = cart.find(i => i._id === item._id);
                return (
                  <div key={item._id} className="flex justify-between gap-6 group">
                    <div className="flex-1">
                      <div className="w-4 h-4 border-2 border-green-500 rounded flex items-center justify-center mb-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      </div>
                      <h3 className="font-black text-lg mb-1">{item.dish}</h3>
                      <p className="text-sm font-bold text-gray-800 mb-2">₹{item.price}</p>
                      <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">Delicious and freshly prepared {item.dish} made with premium ingredients.</p>
                    </div>
                    <div className="relative w-32 h-32 shrink-0">
                      <img 
                        src={item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=300'} 
                        className="w-full h-full object-cover rounded-2xl shadow-md group-hover:shadow-xl transition-shadow"
                      />
                      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[90%] bg-white p-1 rounded-xl shadow-lg border border-gray-100 flex items-center justify-between">
                        {cartItem ? (
                          <div className="flex items-center justify-between w-full px-2">
                            <button onClick={() => removeFromCart(item._id)} className="text-primary hover:bg-primary/10 p-1 rounded-lg">
                              <Minus className="size-4 stroke-[3]" />
                            </button>
                            <span className="font-black text-sm">{cartItem.qty}</span>
                            <button onClick={() => addToCart(item, id)} className="text-primary hover:bg-primary/10 p-1 rounded-lg">
                              <Plus className="size-4 stroke-[3]" />
                            </button>
                          </div>
                        ) : (
                          <button 
                            onClick={() => addToCart(item, id)}
                            className="w-full py-1.5 text-xs font-black text-primary hover:bg-primary/5 rounded-lg transition-colors"
                          >
                            ADD
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sticky Sidebar Cart */}
          <div className="hidden lg:block w-80 sticky top-24 h-fit">
            <div className="bg-white border-2 border-gray-50 rounded-3xl p-6 shadow-sm">
              <h3 className="font-black text-xl mb-6 flex items-center gap-2">
                <ShoppingBag className="size-5 text-primary" />
                Cart
              </h3>
              
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ShoppingBag className="size-8 text-gray-300" />
                  </div>
                  <p className="font-bold text-gray-400 text-sm">Your cart is empty</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map(item => (
                    <div key={item._id} className="flex justify-between items-center">
                      <div className="flex-1">
                        <p className="font-bold text-sm line-clamp-1">{item.dish}</p>
                        <p className="text-xs text-gray-400 font-bold">₹{item.price} x {item.qty}</p>
                      </div>
                      <div className="flex items-center gap-3 bg-gray-50 p-1 rounded-lg ml-4">
                        <button onClick={() => removeFromCart(item._id)}><Minus className="size-3" /></button>
                        <span className="text-xs font-black">{item.qty}</span>
                        <button onClick={() => addToCart(item, id)}><Plus className="size-3" /></button>
                      </div>
                    </div>
                  ))}
                  
                  <div className="border-t-2 border-dashed border-gray-100 pt-6 mt-6">
                    <div className="flex justify-between items-center mb-6">
                      <span className="font-bold">Subtotal</span>
                      <span className="font-black text-lg">₹{total}</span>
                    </div>
                    <button className="btn-primary w-full py-4 text-sm font-black shadow-primary/20">
                      Checkout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Floating Cart */}
      <AnimatePresence>
        {cart.length > 0 && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-6 left-4 right-4 lg:hidden z-50 bg-primary p-4 rounded-2xl shadow-2xl flex justify-between items-center"
          >
            <div className="text-black">
              <p className="text-[10px] font-black uppercase tracking-widest opacity-60">View Cart</p>
              <p className="font-black text-lg leading-tight">{cart.length} Items | ₹{total}</p>
            </div>
            <button className="bg-black text-white px-6 py-2 rounded-xl text-sm font-black">
              Go to Cart
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AIChatbot menu={menu} restaurantId={id} />
    </div>
  );
};

export default RestaurantDetails;
