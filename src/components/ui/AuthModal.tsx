import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setAuthModalOpen, login, signup } = useStore();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('aanya.sharma@velora.in');
  const [mobile, setMobile] = useState('+91 98204 51290');
  const [password, setPassword] = useState('••••••••');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      login(email, password);
    } else {
      signup(fullName || 'Atelier Member', email, mobile, password);
    }
  };

  return (
    <AnimatePresence>
      {isAuthModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setAuthModalOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#F7F6F2] text-[#242424] w-full max-w-md p-8 sm:p-10 shadow-2xl border border-[#D8C7AF]/50 relative"
          >
            <button
              onClick={() => setAuthModalOpen(false)}
              aria-label="Close sign in"
              className="absolute top-5 right-5 p-2 text-[#858585] hover:text-[#111111] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[10px] uppercase tracking-[0.28em] text-[#858585] block mb-2">
              VÉLORA PRIVÉ ACCESS
            </span>
            <h2 className="font-display text-3xl text-[#111111] mb-6">
              {mode === 'login' ? 'Sign In to Your Atelier' : 'Create Your Identity'}
            </h2>

            <div className="flex border-b border-[#DCD8CE] mb-6">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`flex-1 pb-3 text-xs uppercase tracking-[0.18em] transition-colors border-b-2 ${
                  mode === 'login'
                    ? 'border-[#111111] text-[#111111] font-medium'
                    : 'border-transparent text-[#858585]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode('signup')}
                className={`flex-1 pb-3 text-xs uppercase tracking-[0.18em] transition-colors border-b-2 ${
                  mode === 'signup'
                    ? 'border-[#111111] text-[#111111] font-medium'
                    : 'border-transparent text-[#858585]'
                }`}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-[#858585] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Kabir Malhotra"
                    className="w-full bg-white border border-[#DCD8CE] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#111111]"
                  />
                </div>
              )}

              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#858585] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-[#DCD8CE] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#111111]"
                />
              </div>

              {mode === 'signup' && (
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-[#858585] mb-1.5">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="w-full bg-white border border-[#DCD8CE] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#111111]"
                  />
                </div>
              )}

              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#858585] mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white border border-[#DCD8CE] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#111111]"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 bg-[#111111] text-white py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-[#242424] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{mode === 'login' ? 'Enter Atelier' : 'Create Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <p className="mt-5 text-[11px] text-[#858585] text-center">
              Simulated authentication for live client demonstration by Quenoxa Global Technologies.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
