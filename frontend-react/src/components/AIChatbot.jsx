import React, { useState, useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';
import { MessageSquare, Send, X, Bot, ShoppingCart, Mic, MicOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const AIChatbot = ({ menu: localMenu, restaurantId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! I am Anotbot, your UrWish Assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const { cart, addToCart } = useCart();
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async (text = input) => {
    if (!text.trim()) return;

    setMessages(prev => [...prev, { role: 'user', text }]);
    setInput('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/api/ai/chat', { prompt: text });
      const data = res.data;

      setMessages(prev => [...prev, { 
        role: 'bot', 
        text: data.text || "I'm here to help!",
        suggestions: data.suggested_items_full 
      }]);

      // Handle Automated Order
      if (data.intent === 'ORDER' && data.detected_order) {
        data.detected_order.forEach(detected => {
          const item = localMenu.find(m => 
            m.name.toLowerCase().includes(detected.name.toLowerCase()) ||
            detected.name.toLowerCase().includes(m.name.toLowerCase())
          );
          if (item) {
            const qty = Number(detected.quantity) || 1;
            for(let i=0; i<qty; i++) addToCart(item, restaurantId);
          }
        });
      }

      // Handle Cancellation
      if (data.intent === 'CANCEL') {
        const phone = localStorage.getItem('UrWish_User_Phone') || localStorage.getItem('userPhone');
        if (phone) {
          try {
            const orderRes = await axios.get(`http://localhost:5000/api/orders/customer/my-orders?phone=${phone}`);
            const cancellable = orderRes.data.filter(o => !['Delivered', 'Cancelled'].includes(o.status));
            
            if (cancellable.length > 0) {
              setMessages(prev => [...prev, { 
                role: 'bot', 
                text: 'Which order would you like to cancel?',
                suggestions: cancellable.map(o => ({
                  _id: o._id,
                  name: `Order #${o._id.slice(-4)}`,
                  price: o.totalAmount,
                  isOrder: true
                }))
              }]);
            } else {
              setMessages(prev => [...prev, { role: 'bot', text: "You don't have any orders that can be cancelled right now." }]);
            }
          } catch (e) {
            console.error("Failed to fetch orders for cancellation");
          }
        } else {
          setMessages(prev => [...prev, { role: 'bot', text: "Please login to view and cancel your orders." }]);
        }
      }
    } catch (err) {
      const errorMsg = err.response?.data?.text || "The AI service is currently unavailable. Please try again in a moment!";
      setMessages(prev => [...prev, { role: 'bot', text: errorMsg }]);
    } finally {
      setLoading(false);
    }
  };

  const toggleVoice = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Voice recognition not supported.");
      return;
    }
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = 'en-US';
    if (isListening) {
      setIsListening(false);
      recognition.stop();
    } else {
      setIsListening(true);
      recognition.start();
      recognition.onresult = (e) => {
        handleSend(e.results[0][0].transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className="bg-white w-80 md:w-[400px] h-[600px] rounded-[2.5rem] shadow-[0_32px_128px_rgba(0,0,0,0.2)] border border-gray-100 flex flex-col overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="bg-black p-6 flex justify-between items-center text-white">
              <div className="flex items-center gap-3">
                <div className="bg-primary p-2 rounded-2xl">
                  <Bot className="size-6 text-black animate-pulse" />
                </div>
                <div>
                  <h4 className="font-black text-lg leading-none">Anotbot AI</h4>
                  <p className="text-[10px] font-bold text-primary tracking-widest uppercase mt-1">Smart Assistant</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-xl transition-colors">
                <X className="size-5" />
              </button>
            </div>

            {/* Messages */}
            <div ref={chatRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50">
              {messages.map((m, i) => (
                <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-3xl text-sm font-bold leading-relaxed shadow-sm ${
                    m.role === 'user' ? 'bg-primary text-black rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none'
                  }`}>
                    {m.text}
                  </div>

                  {/* Suggestions Row */}
                  {m.suggestions && m.suggestions.length > 0 && (
                    <div className="flex gap-3 overflow-x-auto w-full py-4 no-scrollbar">
                      {m.suggestions.map(item => (
                        <div key={item._id} className="min-w-[150px] bg-white rounded-3xl p-3 border border-gray-100 shadow-md hover:shadow-xl transition-all group">
                          {item.image && (
                            <img src={item.image} className="h-20 w-full object-cover rounded-2xl mb-2 group-hover:scale-110 transition-transform" />
                          )}
                          <p className="text-[10px] font-black line-clamp-1">{item.name}</p>
                          <p className="text-[10px] font-bold text-primary mb-3">₹{item.price}</p>
                          <button 
                            onClick={async () => {
                              if (item.isOrder) {
                                try {
                                  await axios.patch(`http://localhost:5000/api/orders/${item._id}/cancel`);
                                  alert("Order Cancelled!");
                                  handleSend("Refresh orders");
                                } catch (e) {
                                  alert("Cancel failed");
                                }
                              } else {
                                addToCart(item, restaurantId);
                                alert(`Added ${item.name}!`);
                              }
                            }}
                            className={`w-full py-2 text-white text-[10px] font-black rounded-xl transition-all ${
                              item.isOrder ? 'bg-red-500 hover:bg-red-600' : 'bg-black hover:bg-primary hover:text-black'
                            }`}
                          >
                            {item.isOrder ? 'CANCEL' : 'ADD'}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white p-4 rounded-3xl shadow-sm text-xs font-bold text-gray-400 animate-pulse">
                    Anotbot is thinking...
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-6 bg-white border-t border-gray-100 flex items-center gap-3">
              <div className="flex-1 bg-gray-50 rounded-2xl px-4 py-2 flex items-center gap-2 border border-transparent focus-within:border-primary transition-all">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask for food or order..."
                  className="flex-1 bg-transparent border-none outline-none text-sm font-bold"
                />
                <button 
                  onClick={toggleVoice}
                  className={`p-1.5 rounded-lg transition-colors ${isListening ? 'bg-primary text-black animate-pulse' : 'text-gray-400 hover:text-black'}`}
                >
                  <Mic className="size-4" />
                </button>
              </div>
              <button 
                onClick={() => handleSend()}
                className="bg-black text-primary p-3 rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all"
              >
                <Send className="size-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-black text-primary p-5 rounded-[2rem] shadow-[0_24px_48px_rgba(0,0,0,0.3)] hover:scale-110 transition-all active:scale-95 group relative border-4 border-white"
      >
        <MessageSquare className="size-7 group-hover:animate-bounce" />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-primary"></span>
        </span>
      </button>
    </div>
  );
};

export default AIChatbot;
