import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { menuService, orderService, restaurantService } from '../services/api';
import { 
  LayoutDashboard, UtensilsCrossed, ClipboardList, TrendingUp, 
  Plus, Trash2, Edit3, Settings, LogOut, Power, CheckCircle2, 
  Clock, IndianRupee, BarChart3, ChevronRight, X 
} from 'lucide-react';

import { motion, AnimatePresence } from 'framer-motion';
import { io } from 'socket.io-client';


const RestaurantDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [restaurant, setRestaurant] = useState(null);
  const [menu, setMenu] = useState([]);
  const [orders, setOrders] = useState([]);
  const [popular, setPopular] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [showAddModal, setShowAddModal] = useState(false);
  const [newDish, setNewDish] = useState({ dish: '', price: '', category: '', image: '' });

  useEffect(() => {
    if (user?.restaurantId) {
      fetchData();

      const socket = io('http://localhost:5000');
      
      socket.on('new_order', (newOrder) => {
        setOrders(prev => [newOrder, ...prev]);
      });

      socket.on('order_status_updated', (updatedOrder) => {
        setOrders(prev => prev.map(o => o._id === updatedOrder._id ? updatedOrder : o));
      });

      return () => socket.disconnect();
    }
  }, [user]);


  const fetchData = async () => {
    try {
      const [res, menuRes, ordersRes, popularRes] = await Promise.all([
        restaurantService.getOne(user.restaurantId),
        menuService.getByRestaurant(user.restaurantId),
        orderService.getByRestaurant(user.restaurantId),
        orderService.getPopular(user.restaurantId)
      ]);
      setRestaurant(res.data);
      setMenu(menuRes.data);
      setOrders(ordersRes.data);
      setPopular(popularRes.data);
    } catch (err) {
      console.error("Dashboard fetch failed");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async () => {
    const newStatus = restaurant.status === 'open' ? 'closed' : 'open';
    try {
      await restaurantService.update(restaurant._id, { status: newStatus });
      setRestaurant({ ...restaurant, status: newStatus });
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const handleAddDish = async (e) => {
    e.preventDefault();
    try {
      await menuService.addItem({ ...newDish, restaurantId: restaurant._id });
      setShowAddModal(false);
      fetchData();
    } catch (err) {
      alert("Failed to add dish");
    }
  };

  const handleUpdateOrderStatus = async (orderId, status) => {
    try {
      await orderService.updateStatus(orderId, status);
      fetchData();
    } catch (err) {
      alert("Status update failed");
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading Dashboard...</div>;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-gray-100 flex flex-col p-6 sticky top-0 h-screen">
        <div className="flex items-center gap-2 mb-12">
          <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center font-black text-xl text-primary transform -rotate-12">U</div>
          <span className="font-black text-xl tracking-tighter">Owner Hub</span>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { id: 'overview', label: 'Overview', icon: LayoutDashboard },
            { id: 'menu', label: 'Menu Management', icon: UtensilsCrossed },
            { id: 'orders', label: 'Live Orders', icon: ClipboardList },
            { id: 'analytics', label: 'Analytics', icon: BarChart3 }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all ${
                activeTab === item.id ? 'bg-primary/10 text-black' : 'text-gray-400 hover:bg-gray-50 hover:text-gray-600'
              }`}
            >
              <item.icon className="size-5" />
              {item.label}
              {activeTab === item.id && <ChevronRight className="ml-auto size-4" />}
            </button>
          ))}
        </nav>

        <div className="mt-auto border-t border-gray-100 pt-6">
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm text-red-500 hover:bg-red-50 transition-all">
            <LogOut className="size-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 max-h-screen overflow-y-auto">
        {/* Top bar */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black tracking-tight">{restaurant.name}</h1>
            <p className="text-gray-400 font-bold text-sm">Welcome back, {user.name}!</p>
          </div>
          
          <button 
            onClick={handleToggleStatus}
            className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-black text-sm shadow-xl transition-all ${
              restaurant.status === 'open' ? 'bg-green-500 text-white shadow-green-100' : 'bg-red-500 text-white shadow-red-100'
            }`}
          >
            <Power className="size-4" />
            {restaurant.status === 'open' ? 'RESTAURANT OPEN' : 'RESTAURANT CLOSED'}
          </button>
        </header>

        {activeTab === 'overview' && (
          <div className="space-y-10">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 relative overflow-hidden group">
                <div className="bg-primary/10 size-12 rounded-xl flex items-center justify-center text-primary mb-6">
                  <ClipboardList className="size-6" />
                </div>
                <h3 className="text-4xl font-black mb-1">{orders.length}</h3>
                <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Total Orders</p>
                <TrendingUp className="absolute top-8 right-8 text-green-500 size-6 opacity-20 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 relative overflow-hidden">
                <div className="bg-green-500/10 size-12 rounded-xl flex items-center justify-center text-green-500 mb-6">
                  <IndianRupee className="size-6" />
                </div>
                <h3 className="text-4xl font-black mb-1">
                  {orders.reduce((acc, o) => acc + o.items?.reduce((a, i) => a + (i.price * i.quantity), 0) || 0, 0)}
                </h3>
                <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Total Revenue</p>
              </div>
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 relative overflow-hidden">
                <div className="bg-orange-500/10 size-12 rounded-xl flex items-center justify-center text-orange-500 mb-6">
                  <UtensilsCrossed className="size-6" />
                </div>
                <h3 className="text-4xl font-black mb-1">{menu.length}</h3>
                <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Active Menu Items</p>
              </div>
            </div>

            {/* Recent Orders in Overview */}
            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
              <h3 className="font-black text-xl mb-8">Recent Orders</h3>
              <div className="space-y-4">
                {orders.slice(0, 5).map(order => (
                  <div key={order._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                    <div className="flex items-center gap-4">
                      <div className="size-10 bg-white rounded-xl flex items-center justify-center font-black">#{order._id.slice(-4)}</div>
                      <div>
                        <p className="font-bold text-sm">Table {order.tableNumber}</p>
                        <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{order.items?.length} Items</p>
                      </div>
                    </div>
                    <span className="bg-primary/20 text-xs font-black px-3 py-1 rounded-lg uppercase">{order.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'menu' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-black">Manage Your Flavors</h2>
              <button 
                onClick={() => setShowAddModal(true)}
                className="btn-primary"
              >
                <Plus className="size-5" />
                Add New Dish
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {menu.map(item => (
                <div key={item._id} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col">
                  <img src={item.image} className="w-full h-40 object-cover rounded-2xl mb-4" />
                  <div className="flex-1">
                    <h4 className="font-black text-lg mb-1">{item.dish}</h4>
                    <p className="text-primary font-black text-xl mb-4">₹{item.price}</p>
                    <div className="flex items-center gap-4">
                      <button className="flex-1 bg-gray-50 h-12 rounded-xl flex items-center justify-center text-gray-400 hover:text-black transition-colors"><Edit3 className="size-5" /></button>
                      <button className="flex-1 bg-gray-50 h-12 rounded-xl flex items-center justify-center text-red-500 hover:bg-red-50 transition-colors"><Trash2 className="size-5" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}


        {activeTab === 'orders' && (
          <div className="space-y-8">
            <h2 className="text-2xl font-black">Live Order Queue</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {orders.filter(o => o.status !== 'Completed').map(order => (
                <div key={order._id} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-black text-2xl tracking-tighter">#{order._id.slice(-6)}</span>
                        <span className="bg-black text-primary text-[10px] font-black px-2 py-0.5 rounded uppercase">TABLE {order.tableNumber}</span>
                      </div>
                      <p className="text-xs text-gray-400 font-bold">{new Date(order.createdAt).toLocaleTimeString()}</p>
                    </div>
                    <div className="bg-orange-500/10 text-orange-500 p-2 rounded-xl"><Clock className="size-5" /></div>
                  </div>
                  
                  <div className="space-y-3 mb-8 flex-1">
                    {order.items?.map((item, i) => (
                      <div key={i} className="flex justify-between items-center font-bold text-sm">
                        <span>{item.quantity} x {item.name}</span>
                        <span>₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => handleUpdateOrderStatus(order._id, 'Preparing')}
                      className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-widest border-2 transition-all ${
                        order.status === 'Preparing' ? 'bg-orange-500 border-orange-500 text-white' : 'border-gray-100 text-gray-400 hover:border-orange-500 hover:text-orange-500'
                      }`}
                    >
                      Preparing
                    </button>
                    <button 
                      onClick={() => handleUpdateOrderStatus(order._id, 'Ready')}
                      className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-widest border-2 transition-all ${
                        order.status === 'Ready' ? 'bg-green-500 border-green-500 text-white' : 'border-gray-100 text-gray-400 hover:border-green-500 hover:text-green-500'
                      }`}
                    >
                      Ready
                    </button>
                  </div>

                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Add Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-[2.5rem] p-10 overflow-hidden"
            >
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-2xl font-black tracking-tight">Add New Dish</h3>
                <button onClick={() => setShowAddModal(false)}><X /></button>
              </div>
              <form onSubmit={handleAddDish} className="space-y-6">
                <input 
                  placeholder="Dish Name" 
                  className="w-full bg-gray-50 px-6 py-4 rounded-2xl outline-none font-bold placeholder:text-gray-300"
                  onChange={(e) => setNewDish({ ...newDish, dish: e.target.value })}
                  required
                />
                <input 
                  type="number" 
                  placeholder="Price (₹)" 
                  className="w-full bg-gray-50 px-6 py-4 rounded-2xl outline-none font-bold"
                  onChange={(e) => setNewDish({ ...newDish, price: e.target.value })}
                  required
                />
                <input 
                  placeholder="Image URL" 
                  className="w-full bg-gray-50 px-6 py-4 rounded-2xl outline-none font-bold"
                  onChange={(e) => setNewDish({ ...newDish, image: e.target.value })}
                  required
                />
                <button type="submit" className="w-full btn-primary py-5 rounded-2xl font-black shadow-primary/30 text-lg">Create Dish</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RestaurantDashboard;
