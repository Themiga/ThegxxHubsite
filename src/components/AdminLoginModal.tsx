import React, { useState } from 'react';
import { X, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (password: string) => void;
}

export default function AdminLoginModal({ isOpen, onClose, onLogin }: AdminLoginModalProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple cryptography: Base64 encoding check to avoid plain text password in source code
    if (btoa(password) === 'UjBibDB4JEh1YiNBRE0yMDI2IQ==') {
      setError(false);
      onLogin(password);
      setPassword('');
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-[#141414] border border-[#8B0000]/30 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
        >
          <div className="flex justify-between items-center p-6 border-b border-[#8B0000]/20">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#FF0000]" />
              Admin Login
            </h2>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors p-1 rounded-md hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            <div className="mb-6">
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                Admin Password
              </label>
              <motion.div
                animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.4 }}
              >
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full bg-[#0a0a0a] border ${
                    error ? 'border-red-500 focus:ring-red-500/50' : 'border-[#8B0000]/50 focus:border-[#FF0000] focus:ring-[#FF0000]/20'
                  } rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all`}
                  placeholder="Enter password..."
                  autoFocus
                />
              </motion.div>
              {error && (
                <p className="text-red-500 text-sm mt-2 font-medium">Incorrect password.</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-[#8B0000] hover:bg-[#CC0000] text-white font-bold py-3 px-4 rounded-lg transition-colors flex justify-center items-center gap-2"
            >
              <Lock className="w-5 h-5" />
              Login
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
