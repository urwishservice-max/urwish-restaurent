import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { User, Phone, Calendar, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SignupPage = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', dob: '' });
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1); // 1: Info, 2: OTP
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/customer/signup', formData);
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.error || "Failed to sign up");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/customer/verify-otp', { 
        phone: formData.phone, 
        otp 
      });
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.error || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-primary/10 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl p-10 border border-white">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center font-black text-3xl shadow-lg mx-auto mb-6 transform -rotate-12">U</div>
          <h1 className="text-3xl font-black tracking-tighter">
            {step === 1 ? "Create Account" : "Verify OTP"}
          </h1>
          <p className="text-gray-500 font-bold text-sm">
            {step === 1 ? "Join the UrWish community today" : `Code sent to ${formData.phone}`}
          </p>
        </div>

        {step === 1 ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Full Name</label>
              <div className="bg-gray-50 flex items-center gap-3 px-5 py-3 rounded-2xl border border-gray-100 focus-within:border-primary transition-colors">
                <User className="size-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="bg-transparent border-none outline-none w-full font-bold text-sm"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Phone Number</label>
              <div className="bg-gray-50 flex items-center gap-3 px-5 py-3 rounded-2xl border border-gray-100 focus-within:border-primary transition-colors">
                <Phone className="size-4 text-gray-400" />
                <input 
                  type="tel" 
                  placeholder="9876543210" 
                  className="bg-transparent border-none outline-none w-full font-bold text-sm"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Date of Birth</label>
              <div className="bg-gray-50 flex items-center gap-3 px-5 py-3 rounded-2xl border border-gray-100 focus-within:border-primary transition-colors">
                <Calendar className="size-4 text-gray-400" />
                <input 
                  type="date" 
                  className="bg-transparent border-none outline-none w-full font-bold text-sm"
                  required
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full btn-primary py-4 rounded-2xl text-lg font-black shadow-primary/30 flex items-center justify-center gap-3 mt-6"
            >
              {loading ? <Loader2 className="animate-spin" /> : <>Sign Up <ArrowRight /></>}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-6">
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">6-Digit OTP</label>
              <div className="bg-gray-50 flex items-center gap-3 px-5 py-4 rounded-2xl border border-gray-100 focus-within:border-primary transition-colors">
                <CheckCircle2 className="size-5 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="000000" 
                  maxLength={6}
                  className="bg-transparent border-none outline-none w-full font-bold text-2xl tracking-[0.5em] text-center"
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full btn-primary py-4 rounded-2xl text-lg font-black shadow-primary/30 flex items-center justify-center gap-3"
            >
              {loading ? <Loader2 className="animate-spin" /> : <>Verify & Signup <ArrowRight /></>}
            </button>
            <button 
              type="button" 
              onClick={() => setStep(1)}
              className="w-full text-center text-sm font-bold text-gray-400 hover:text-black transition-colors"
            >
              Back to Edit Info
            </button>
          </form>
        )}

        <p className="text-center mt-6 text-sm font-bold text-gray-400">
          Already have an account? <button onClick={() => navigate('/login')} className="text-black hover:text-primary underline">Sign In</button>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
