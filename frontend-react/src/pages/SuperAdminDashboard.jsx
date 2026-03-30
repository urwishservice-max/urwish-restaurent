import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Navbar from '../components/Navbar';
import { 
  Building2, Users, ShoppingCart, TrendingUp, 
  MapPin, Settings, ShieldCheck, Search, Globe 
} from 'lucide-react';

const SuperAdminDashboard = () => {
  const [stats, setStats] = useState({ restaurants: [], totalOrders: 0, totalCustomers: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGlobalStats();
  }, []);

  const fetchGlobalStats = async () => {
    try {
      const [resRes, ordersRes, usersRes] = await Promise.all([
        api.get('/restaurants'),
        api.get('/test-orders'), // Using your existing test route for all orders
        api.get('/auth/profile') // Just to check role, we'd need a real users list route in production
      ]);
      setStats({
        restaurants: resRes.data,
        totalOrders: ordersRes.data.length,
        totalCustomers: 120, // Mocked for now
      });
    } catch (err) {
      console.error("Failed to fetch global stats");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading Platform Overview...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-12">
        <header className="mb-12">
          <h1 className="text-4xl font-black tracking-tight mb-2">Platform <span className="text-primary italic">Intelligence</span></h1>
          <p className="text-gray-500 font-bold">Managing {stats.restaurants.length} Restaurants | Total orders {stats.totalOrders}</p>
        </header>

        {/* Global KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 group">
            <Building2 className="size-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="text-3xl font-black">{stats.restaurants.length}</h4>
            <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Onboarded Restaurants</p>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 group">
            <Users className="size-8 text-blue-500 mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="text-3xl font-black">{stats.totalCustomers}</h4>
            <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Active Customers</p>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 group">
            <ShoppingCart className="size-8 text-green-500 mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="text-3xl font-black">{stats.totalOrders}</h4>
            <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Platform Orders</p>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 group">
            <Globe className="size-8 text-orange-500 mb-4 group-hover:scale-110 transition-transform" />
            <h4 className="text-3xl font-black">98.5%</h4>
            <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Service Reliability</p>
          </div>
        </div>

        {/* Restaurant List */}
        <div className="bg-white rounded-[3rem] p-10 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-2xl font-black tracking-tighter">Enterprise Management</h3>
            <div className="flex items-center bg-gray-50 px-4 py-2 rounded-2xl gap-3 border border-gray-100">
              <Search className="text-gray-400 size-5" />
              <input type="text" placeholder="Search enterprise..." className="bg-transparent outline-none font-bold text-sm" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-400 font-black text-[10px] uppercase tracking-widest border-b border-gray-50">
                  <th className="pb-6 px-4">Restaurant</th>
                  <th className="pb-6 px-4">Status</th>
                  <th className="pb-6 px-4">Performance</th>
                  <th className="pb-6 px-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {stats.restaurants.map(res => (
                  <tr key={res._id} className="group hover:bg-gray-50 transition-colors">
                    <td className="py-6 px-4">
                      <div className="flex items-center gap-4">
                        <div className="size-12 rounded-2xl overflow-hidden bg-gray-100">
                          <img src={res.image} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-black text-sm">{res.name}</p>
                          <p className="text-[10px] text-gray-400 font-bold">{res.address}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-6 px-4">
                      <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${
                        res.status === 'open' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                      }`}>
                        {res.status}
                      </span>
                    </td>
                    <td className="py-6 px-4 font-black text-sm">₹{Math.floor(Math.random() * 5000) + 1000}</td>
                    <td className="py-6 px-4">
                      <button className="bg-gray-100 p-2 rounded-xl text-gray-400 hover:text-black hover:bg-primary transition-all">
                        <ShieldCheck className="size-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SuperAdminDashboard;
