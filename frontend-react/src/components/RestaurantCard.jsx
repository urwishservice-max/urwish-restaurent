import React from 'react';
import { Star, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const RestaurantCard = ({ restaurant }) => {
  return (
    <Link to={`/restaurant/${restaurant._id}`} className="premium-card group block">
      <div className="relative h-48 w-full overflow-hidden">
        <img 
          src={restaurant.image || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1000'} 
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
          <Star className="size-4 fill-primary text-primary" />
          <span className="text-xs font-bold">{restaurant.rating || "NEW"}</span>
        </div>
        {restaurant.status === "closed" && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white font-black text-xl tracking-widest uppercase rotate-12 border-4 border-white px-4 py-2">Closed</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">{restaurant.name}</h3>
        </div>
        <p className="text-gray-500 text-sm mb-3 line-clamp-1">{restaurant.category?.join(", ") || "Multi-cuisine"}</p>
        <div className="flex items-center gap-4 text-xs font-bold text-gray-400">
          <div className="flex items-center gap-1">
            <Clock className="size-3" />
            <span>30-40 mins</span>
          </div>
          <span>•</span>
          <span>₹200 for two</span>
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;
