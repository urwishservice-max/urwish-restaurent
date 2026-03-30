import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/api';
import { 
  Flame, Utensils, CheckCircle, Clock, 
  ArrowRight, AlertCircle, ShoppingBag 
} from 'lucide-react';
import { io } from 'socket.io-client';

const KitchenDashboard = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.restaurantId) {
      fetchOrders();
      
      const socket = io('http://localhost:5000');
      socket.emit('join_room', `restaurant_${user.restaurantId}`);
      
      socket.on('new_order', (newOrder) => {
        setOrders(prev => [newOrder, ...prev]);
        // Play sound notification
        new Audio('https://assets.mixkit.co/active_storage/sfx/2358/2358-preview.mp3').play().catch(e => {});
      });

      socket.on('order_status_updated', (updatedOrder) => {
        setOrders(prev => prev.map(o => o._id === updatedOrder._id ? updatedOrder : o));
      });


      return () => socket.disconnect();
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      const res = await orderService.getByRestaurant(user.restaurantId);
      setOrders(res.data.filter(o => o.status !== 'completed'));
    } catch (err) {
      console.error("Order fetch failed");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await orderService.updateStatus(id, status);
    } catch (err) {
      alert("Failed to update status");
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-black text-white">Loading Kitchen...</div>;

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">
      <header className="flex justify-between items-center mb-8 bg-zinc-900 p-6 rounded-3xl border border-zinc-800">
        <div className="flex items-center gap-4">
          <div className="bg-orange-500 p-3 rounded-2xl">
            <Flame className="size-6 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight uppercase">Kitchen Console</h1>
            <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">{orders.length} Active Orders</p>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-zinc-800 px-4 py-2 rounded-xl">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
          <span className="text-xs font-black uppercase">Live Connection</span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {orders.map((order) => (
          <div key={order._id} className="bg-zinc-900 border border-zinc-800 rounded-[2rem] overflow-hidden flex flex-col">
            <div className={`p-4 flex justify-between items-center ${
              order.status === 'Order Placed' ? 'bg-blue-500 text-white' : 
              order.status === 'Preparing' ? 'bg-orange-500 text-white' : 'bg-green-500 text-white'
            }`}>
              <span className="font-black text-lg">Table {order.tableNumber}</span>
              <span className="text-[10px] font-black uppercase tracking-widest">{order.status}</span>
            </div>

            <div className="p-6 flex-1">
              <div className="flex justify-between items-center mb-6">
                <span className="text-zinc-500 font-bold text-xs uppercase tracking-widest">#{order._id.slice(-6)}</span>
                <div className="flex items-center gap-1 text-zinc-400">
                  <Clock className="size-3" />
                  <span className="text-[10px] font-black">{new Date(order.createdAt).toLocaleTimeString()}</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {order.items?.map((item, i) => (
                  <div key={i} className="flex justify-between items-start">
                    <div className="flex gap-3">
                      <span className="bg-zinc-800 px-2 rounded font-black text-orange-500">{item.quantity}</span>
                      <span className="font-bold text-sm">{item.name}</span>
                    </div>
                  </div>
                ))}
              </div>

            </div>

            <div className="p-6 pt-0 mt-auto">
              {order.status === 'Order Placed' && (
                <button 
                  onClick={() => updateStatus(order._id, 'Preparing')}
                  className="w-full bg-zinc-800 hover:bg-orange-500 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                >
                  Start Preparing <ArrowRight className="size-4" />
                </button>
              )}
              {order.status === 'Preparing' && (
                <button 
                  onClick={() => updateStatus(order._id, 'Ready')}
                  className="w-full bg-orange-500 hover:bg-green-500 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                >
                  Mark as Ready <CheckCircle className="size-4" />
                </button>
              )}
              {order.status === 'Ready' && (

                <div className="text-center py-4 bg-green-500/10 border border-green-500/20 rounded-2xl">
                  <p className="text-green-500 font-black text-xs uppercase tracking-widest">Wait for Pickup</p>
                </div>
              )}
            </div>
          </div>
        ))}

        {orders.length === 0 && (
          <div className="col-span-full py-32 text-center text-zinc-600">
            <Utensils className="size-12 mx-auto mb-4 opacity-20" />
            <p className="font-black text-xl">All orders served. Great job!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default KitchenDashboard;
