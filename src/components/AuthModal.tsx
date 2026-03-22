import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: { fullName: string; email: string }) => void;
  initialMode?: 'signin' | 'signup';
}

const DEMO_CREDENTIALS = {
  email: 'admin@smartskin.ai',
  password: 'password123'
};

interface Account {
  email: string;
  password: string;
  fullName: string;
}

export default function AuthModal({ isOpen, onClose, onAuthSuccess, initialMode = 'signin' }: AuthModalProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const getAccounts = (): Account[] => {
    const saved = localStorage.getItem('smartskin_accounts');
    return saved ? JSON.parse(saved) : [];
  };

  const saveAccount = (account: Account) => {
    const accounts = getAccounts();
    accounts.push(account);
    localStorage.setItem('smartskin_accounts', JSON.stringify(accounts));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    if (mode === 'signin') {
      const accounts = getAccounts();
      const userAccount = accounts.find(acc => acc.email === trimmedEmail && acc.password === trimmedPassword);
      const isDemo = trimmedEmail === DEMO_CREDENTIALS.email && trimmedPassword === DEMO_CREDENTIALS.password;

      if (userAccount || isDemo) {
        setSuccess(true);
        const userData = userAccount || { fullName: 'Admin User', email: DEMO_CREDENTIALS.email };
        
        setTimeout(() => {
          onAuthSuccess(userData);
          onClose();
          setSuccess(false);
          setEmail('');
          setPassword('');
        }, 800);
      } else {
        setError('Invalid credentials. Please check your email and password.');
      }
    } else {
      // Signup mode
      const accounts = getAccounts();
      if (accounts.some(acc => acc.email === trimmedEmail) || trimmedEmail === DEMO_CREDENTIALS.email) {
        setError('An account with this email already exists.');
        return;
      }

      saveAccount({ email: trimmedEmail, password: trimmedPassword, fullName });
      setSuccess(true);
      setTimeout(() => {
        setMode('signin');
        setSuccess(false);
        setError('');
        // Keep email for easier sign-in but clear password
        setPassword('');
      }, 2000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white p-8 shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold text-slate-800">
                {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
              </h2>
            </div>

            {success ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-8 text-emerald-600"
              >
                <div className="mb-4 rounded-full bg-emerald-100 p-3">
                  <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-lg font-medium">
                  {mode === 'signin' ? 'Signed in successfully!' : 'Account created!'}
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'signup' && (
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-700">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 outline-none transition-all focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-700">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 outline-none transition-all focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-700">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 outline-none transition-all focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                    />
                  </div>
                </div>

                {error && (
                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-sm font-medium text-rose-500"
                  >
                    {error}
                  </motion.p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-teal-500 py-3.5 font-bold text-white shadow-lg shadow-teal-500/30 transition-all hover:bg-teal-600 active:scale-[0.98]"
                >
                  {mode === 'signin' ? 'Sign In' : 'Create Account'}
                </button>

                <div className="mt-6 text-center text-sm text-slate-500">
                  {mode === 'signin' ? (
                    <p>
                      Don't have an account?{' '}
                      <button
                        type="button"
                        onClick={() => setMode('signup')}
                        className="font-semibold text-teal-600 hover:underline"
                      >
                        Sign up
                      </button>
                    </p>
                  ) : (
                    <p>
                      Already have an account?{' '}
                      <button
                        type="button"
                        onClick={() => setMode('signin')}
                        className="font-semibold text-teal-600 hover:underline"
                      >
                        Sign in
                      </button>
                    </p>
                  )}
                </div>
              </form>
            )}
            
            <div className="mt-8 border-t border-slate-100 pt-4 text-center">
              <p className="text-[10px] uppercase tracking-widest text-slate-400">
                Demo Credentials: admin@smartskin.ai / password123
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
