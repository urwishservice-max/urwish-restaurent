import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import RestaurantCard from '../components/RestaurantCard';
import OfferPopup from '../components/OfferPopup';
import { Filter, Search } from 'lucide-react';

const HomePage = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [activeOffer, setActiveOffer] = useState(null);
  const [showOffer, setShowOffer] = useState(false);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const res = await axios.get('http://localhost:5000/restaurants');
        setRestaurants(res.data);
      } catch (err) {
        console.error("Error fetching restaurants:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurants();

    // DELAYED OFFER: Show after 7 seconds
    const offerTimer = setTimeout(() => {
      fetchActiveOffer();
    }, 7000);

    return () => clearTimeout(offerTimer);
  }, []);

  const fetchActiveOffer = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/offers/active');
      if (res.data && res.data.isActive) {
        setActiveOffer(res.data);
        setShowOffer(true);
      }
    } catch (err) {
      console.error("Failed to fetch offer:", err);
    }
  };

  const categories = ['All', 'Healthy', 'Pizza', 'Biriyani', 'Burgers', 'South Indian', 'Chinese'];

  const filteredRestaurants = filter === 'All' 
    ? restaurants 
    : restaurants.filter(r => r.category?.includes(filter));

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-primary/5 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">
            Craving for <span className="text-primary italic">Happiness?</span>
          </h1>
          <p className="text-gray-600 max-w-xl mb-8 font-medium">
            Order from the best restaurants near you and enjoy lightning-fast delivery at your doorstep.
          </p>
          
          <div className="w-full max-w-2xl bg-white p-2 rounded-2xl shadow-xl flex items-center border border-gray-100">
            <div className="px-4 flex items-center gap-2 border-r border-gray-100 flex-1">
              <Search className="text-gray-400 size-5" />
              <input 
                type="text" 
                placeholder="Search for 'Chicken Biriyani'..." 
                className="w-full py-3 outline-none font-medium text-sm"
              />
            </div>
            <button className="btn-primary py-3 px-8 hidden md:block">Search</button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Filters */}
        <div className="flex items-center gap-4 mb-12 overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-xl font-bold text-sm shrink-0">
            <Filter className="size-4" />
            <span>Filters</span>
          </div>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-xl font-bold text-sm transition-all shrink-0 border-2 ${
                filter === cat 
                ? 'border-primary bg-primary/10 text-black' 
                : 'border-transparent bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Restaurant Grid */}
        <h2 className="text-2xl font-black mb-8 tracking-tight">Best Restaurants in <span className="text-primary underline decoration-4 underline-offset-4">Chennai</span></h2>
        
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[1,2,3,4,5,6,7,8].map(i => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 h-48 rounded-2xl mb-4"></div>
                <div className="h-4 bg-gray-200 w-3/4 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 w-1/2 rounded"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredRestaurants.map(restaurant => (
              <RestaurantCard key={restaurant._id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </main>

      {/* Offer Popup */}
      {showOffer && activeOffer && (
        <OfferPopup offer={activeOffer} onClose={() => setShowOffer(false)} />
      )}
    </div>
  );
};

export default HomePage;
