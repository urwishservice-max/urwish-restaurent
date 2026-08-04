const mongoose = require('mongoose');
const dns = require('dns');
try { dns.setServers(['8.8.8.8', '1.1.1.1']); } catch(e) {}
require('dotenv').config();

const Menu = require('./models/Menu');

const newMenuItems = [
  {
    name: "Special Chicken Dum Biryani",
    price: 320,
    category: "Biryani",
    description: "Authentic Hyderabadi dum biryani cooked with slow-marinated tender chicken, saffron, and aromatic basmati rice.",
    image: "https://images.unsplash.com/photo-1563379091339-014389146f63?auto=format&fit=crop&q=80&w=800",
    isAvailable: true,
    isVisible: true,
    isFeatured: true,
    isTodaysSpecial: true,
    isFavourite: true,
    stock: 25
  },
  {
    name: "Paneer Tikka Masala",
    price: 260,
    category: "North Indian",
    description: "Chargrilled cottage cheese cubes simmered in a spiced, creamy tomato and onion gravy.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=800",
    isAvailable: true,
    isVisible: true,
    isFeatured: true,
    isFavourite: true,
    stock: 20
  },
  {
    name: "Crispy Gobi Manchurian",
    price: 190,
    category: "Starters",
    description: "Crispy cauliflower florets tossed in a tangy garlic-soy sauce with spring onions.",
    image: "https://images.unsplash.com/photo-1601050690597-df056fb0ce28?auto=format&fit=crop&q=80&w=800",
    isAvailable: true,
    isVisible: true,
    stock: 30
  },
  {
    name: "Butter Naan Basket (3 Pcs)",
    price: 110,
    category: "Breads",
    description: "Soft, pillowy clay-oven baked Indian flatbreads generously brushed with pure melted butter.",
    image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=800",
    isAvailable: true,
    isVisible: true,
    stock: 50
  },
  {
    name: "Creamy Malai Kofta",
    price: 280,
    category: "North Indian",
    description: "Melt-in-your-mouth paneer and potato dumplings served in a rich, mild cashew-cream gravy.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=800",
    isAvailable: true,
    isVisible: true,
    isFeatured: true,
    stock: 15
  },
  {
    name: "Mutton Rogan Josh",
    price: 390,
    category: "Main Course",
    description: "Tender slow-cooked mutton pieces in an aromatic Kashmiri red gravy infused with authentic spices.",
    image: "https://images.unsplash.com/photo-1603894584100-3aa769a91439?auto=format&fit=crop&q=80&w=800",
    isAvailable: true,
    isVisible: true,
    isTodaysSpecial: true,
    stock: 12
  },
  {
    name: "South Indian Special Dosa Combo",
    price: 170,
    category: "South Indian",
    description: "Golden crispy Masala Dosa served with spiced potato mash, 3 signature coconut chutneys and hot Sambar.",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=800",
    isAvailable: true,
    isVisible: true,
    isFavourite: true,
    stock: 40
  },
  {
    name: "Chilli Garlic Fried Rice",
    price: 210,
    category: "Chinese",
    description: "Wok-tossed basmati rice with crunchy fresh vegetables, chilli oil, and burnt garlic flavor.",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=800",
    isAvailable: true,
    isVisible: true,
    stock: 35
  },
  {
    name: "Loaded Gourmet Chicken Burger",
    price: 240,
    category: "Burgers",
    description: "Juicy grilled chicken patty with melted cheddar cheese, fresh lettuce, tomatoes, and chef's special mayo.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
    isAvailable: true,
    isVisible: true,
    isFeatured: true,
    stock: 20
  },
  {
    name: "Gulab Jamun with Ice Cream",
    price: 130,
    category: "Desserts",
    description: "Warm, soft Gulab Jamuns served alongside a rich scoop of classic vanilla ice cream.",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800",
    isAvailable: true,
    isVisible: true,
    isTodaysSpecial: true,
    stock: 30
  }
];

async function addItems() {
  try {
    console.log("Connecting to database...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected successfully!");
    
    const inserted = await Menu.insertMany(newMenuItems);
    console.log(`✅ Successfully added ${inserted.length} new items to the menu database!`);
    
    const totalCount = await Menu.countDocuments();
    console.log(`Total menu items now in database: ${totalCount}`);
    
    process.exit(0);
  } catch (err) {
    console.error("❌ Failed to add menu items:", err.message);
    process.exit(1);
  }
}

addItems();
