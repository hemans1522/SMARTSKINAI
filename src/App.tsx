/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import FindDoctor from './components/FindDoctor';
import SkinCareTips from './components/SkinCareTips';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import { MessageCircle } from 'lucide-react';

export default function App() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [user, setUser] = useState<{ fullName: string; email: string } | null>(null);

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-teal-100 selection:text-teal-900">
      <Navbar 
        user={user} 
        onSignIn={() => setIsAuthModalOpen(true)} 
        onLogout={handleLogout}
      />
      
      <main>
        <Hero />
        <HowItWorks />
        <FindDoctor />
        <SkinCareTips />
        <Contact />
      </main>

      <Footer />

      {/* Floating Chat Button */}
      <button className="fixed bottom-8 right-8 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-teal-500 text-white shadow-2xl shadow-teal-500/40 transition-all hover:bg-teal-600 hover:scale-110 active:scale-95">
        <MessageCircle size={28} />
      </button>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onAuthSuccess={(userData) => setUser(userData)}
      />
    </div>
  );
}
