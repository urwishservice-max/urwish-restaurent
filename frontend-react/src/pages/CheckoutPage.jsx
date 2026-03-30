import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axios from 'axios';
import { MapPin, CreditCard, ShoppingBag, ArrowRight, Table, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const CheckoutPage = () => {
  const { cart, total, restaurantId, clearCart } = useCart();
  const { user } = useAuth();
  const [tableNumber, setTableNumber] = useState('');
  const [placing, setPlacing] = useState(false);
  const [orderDone, setOrderDone] = useState(null);
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    if (!tableNumber) return alert("Please enter your table number");
    if (!user) return navigate('/login');

    setPlacing(true);
    try {
      const orderData = {
        restaurantId,
        customerPhone: user.phone,
        table: tableNumber,
        items: cart.map(i => ({ dish: i.dish, price: i.price, qty: i.qty }))
      };
      const res = await axios.post('http://localhost:5000/orders', orderData);
      setOrderDone(res.data.order);
      clearCart();
    } catch (err) {
      alert("Failed to place order");
    } finally {
      setPlacing(false);
    }
  };

  if (orderDone) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="bg-green-500 w-24 h-24 rounded-full flex items-center justify-center mb-8 shadow-xl shadow-green-200"
        >
          <CheckCircle2 className="size-12 text-white" />
        </motion.div>
        <h1 className="text-4xl font-black mb-4">Order Placed!</h1>
        <p className="text-gray-500 font-bold mb-10 max-w-sm">
          Your delicious meal is being prepared. Grab your seat at Table {orderDone.table}!
        </p>
        <div className="bg-gray-50 p-6 rounded-3xl w-full max-w-md mb-10 border border-gray-100">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Order ID</span>
            <span className="font-bold">#{orderDone._id.slice(-6)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Status</span>
            <span className="bg-primary px-3 py-1 rounded-lg font-black text-[10px] uppercase">Placed</span>
          </div>
        </div>
        <button 
          onClick={() => navigate('/')}
          className="btn-primary"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-5xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-black mb-10 tracking-tight">Checkout</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form Side */}
          <div className="lg:col-span-2 space-y-8">
            {/* Table Selection */}
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-primary/20 p-2 rounded-xl text-primary">
                  <Table className="size-5" />
                </div>
                <h3 className="font-black text-xl">Table Number</h3>
              </div>
              <p className="text-sm text-gray-500 mb-6 font-medium">Please enter the table number where you're currently seated.</p>
              <input 
                type="text" 
                placeholder="Ex: T-01" 
                className="bg-gray-50 w-full px-6 py-4 rounded-2xl border-2 border-transparent focus:border-primary outline-none font-black text-lg transition-all"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
              />
            </div>

            {/* Payment Method */}
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 opacity-60">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-blue-500/20 p-2 rounded-xl text-blue-500">
                  <CreditCard className="size-5" />
                </div>
                <h3 className="font-black text-xl">Payment</h3>
              </div>
              <div className="border-2 border-primary bg-primary/5 p-4 rounded-2xl flex items-center justify-between">
                <span className="font-bold">Pay at Counter / Cash</span>
                <CheckCircle2 className="text-primary fill-primary/10" />
              </div>
              <p className="text-[10px] font-black text-gray-400 mt-4 uppercase text-center tracking-widest">More payment options coming soon</p>
            </div>
          </div>

          {/* Order Summary Side */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-gray-100 sticky top-24">
              <h3 className="font-black text-xl mb-8 flex items-center gap-2">
                <ShoppingBag className="size-5 text-primary" />
                Your Order
              </h3>
              
              <div className="space-y-4 mb-8">
                {cart.map(item => (
                  <div key={item._id} className="flex justify-between items-center text-sm">
                    <span className="font-bold text-gray-600">{item.qty} x {item.dish}</span>
                    <span className="font-black">₹{item.price * item.qty}</span>
                  </div>
                ))}
              </div>

              <div className="border-t-2 border-dashed border-gray-100 pt-6 space-y-3">
                <div className="flex justify-between items-center text-gray-500 text-sm font-bold">
                  <span>Subtotal</span>
                  <span>₹{total}</span>
                </div>
                <div className="flex justify-between items-center text-gray-500 text-sm font-bold">
                  <span>Platform Fee</span>
                  <span>₹10</span>
                </div>
                <div className="flex justify-between items-center pt-4 mb-8">
                  <span className="font-black text-xl">Total</span>
                  <span className="font-black text-2xl text-primary">₹{total + 10}</span>
                </div>
              </div>

              <button 
                onClick={handlePlaceOrder}
                disabled={placing}
                className="w-full btn-primary py-5 rounded-2xl text-lg font-black shadow-primary/30 flex items-center justify-center gap-3"
              >
                {placing ? 'Placing Order...' : <>Place Order <ArrowRight /></>}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CheckoutPage;
