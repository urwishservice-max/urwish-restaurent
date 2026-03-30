import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Phone, ArrowRight, Loader2 } from 'lucide-react';

const LoginPage = () => {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/customer/login', { phone });
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.error || "Login failed. If you don't have an account, please Sign Up.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-primary/10 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl p-10 border border-white border-8">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center font-black text-3xl shadow-lg mx-auto mb-6 transform -rotate-12 outline outline-offset-4 outline-primary/20">U</div>
          <h1 className="text-3xl font-black tracking-tighter">Welcome Back</h1>
          <p className="text-gray-500 font-bold text-sm">Sign in to continue your food journey</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-4">Phone Number</label>
            <div className="bg-gray-50 flex items-center gap-3 px-5 py-4 rounded-2xl border border-gray-100 focus-within:border-primary transition-colors focus-within:bg-white shadow-inner">
              <Phone className="size-5 text-gray-400" />
              <input 
                type="tel" 
                placeholder="9876543210" 
                className="bg-transparent border-none outline-none w-full font-bold text-lg"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full btn-primary py-5 rounded-2xl text-lg font-black shadow-primary/30 flex items-center justify-center gap-3 active:scale-[0.98] transition-all hover:bg-black hover:text-white"
          >
            {loading ? <Loader2 className="animate-spin" /> : <>Sign In <ArrowRight /></>}
          </button>
        </form>

        <p className="text-center mt-8 text-sm font-bold text-gray-400">
          Don't have an account? <button onClick={() => navigate('/signup')} className="text-black hover:text-primary underline font-black decoration-2">Join UrWish</button>
        </p>
      </div>
    </div>
  );
};


export default LoginPage;

