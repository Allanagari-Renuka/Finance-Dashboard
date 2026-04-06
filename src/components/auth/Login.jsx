import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { motion } from 'framer-motion';
import { CreditCard, Mail, Lock, User, ArrowRight } from 'lucide-react';

export const Login = () => {
  const { login, signup, setActiveSection } = useFinance();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    await new Promise(resolve => setTimeout(resolve, 800));

    if (isLogin) {
      const result = login(formData.email, formData.password);
      if (result.success) {
        setActiveSection('Dashboard');
      } else {
        setError(result.error);
      }
    } else {
      const result = signup(formData.name, formData.email, formData.password);
      if (result.success) {
        setIsLogin(true);
        setSuccess('Account created! Please login to continue.');
        setFormData({ name: '', email: '', password: '' });
      } else {
        setError(result.error);
      }
    }
    setIsLoading(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-gray-900 border border-gray-800 rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-2xl">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 md:gap-3 mb-6 md:mb-8">
            <div className="w-10 md:w-12 h-10 md:h-12 bg-gradient-to-tr from-brand-primary to-purple-500 rounded-xl flex items-center justify-center shadow-lg transform rotate-6">
              <CreditCard className="text-white w-6 md:w-7 h-6 md:h-7" />
            </div>
            <span className="text-xl md:text-2xl font-bold text-white tracking-tight">Finance Dashboard</span>
          </div>

          {/* Title */}
          <div className="text-center mb-6 md:mb-8">
            <h1 className="text-xl md:text-2xl font-bold text-white mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-xs md:text-sm text-gray-400">
              {isLogin ? 'Sign in to access your Finance dashboard' : 'Join us and start tracking your Finances'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
            {!isLogin && (
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 md:w-5 h-4 md:h-5" />
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required={!isLogin}
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl py-2.5 md:py-3 pl-10 md:pl-12 pr-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all"
                />
              </div>
            )}

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 md:w-5 h-4 md:h-5" />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-xl py-2.5 md:py-3 pl-10 md:pl-12 pr-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 md:w-5 h-4 md:h-5" />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-xl py-2.5 md:py-3 pl-10 md:pl-12 pr-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all"
              />
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-lg text-rose-400 text-sm text-center"
              >
                {error}
              </motion.div>
            )}

            {success && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400 text-sm text-center"
              >
                {success}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-brand-primary hover:bg-brand-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-2.5 md:py-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-300"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {isLogin ? 'Sign In' : 'Create Account'}
                  <ArrowRight className="w-4 md:w-5 h-4 md:h-5" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6 md:my-8">
            <div className="flex-1 h-px bg-gray-800" />
            <span className="text-xs text-gray-500 uppercase tracking-widest">or</span>
            <div className="flex-1 h-px bg-gray-800" />
          </div>

          {/* Toggle */}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
              setFormData({ name: '', email: '', password: '' });
            }}
            className="w-full text-center text-xs md:text-sm text-gray-400 hover:text-white transition-colors"
          >
            {isLogin ? (
              <span>Don't have an account? <span className="text-brand-primary font-bold">Sign Up</span></span>
            ) : (
              <span>Already have an account? <span className="text-brand-primary font-bold">Sign In</span></span>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
};