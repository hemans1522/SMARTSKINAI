import React from 'react';
import { Stethoscope, MapPin, BookOpen, MessageSquare } from 'lucide-react';

interface NavbarProps {
  user: { fullName: string; email: string } | null;
  onSignIn: () => void;
  onLogout: () => void;
}

export default function Navbar({ user, onSignIn, onLogout }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500 text-white shadow-lg shadow-teal-500/20">
              <Stethoscope size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800">SmartSkinAI</span>
          </div>

          <div className="hidden md:block">
            <div className="flex items-center gap-8">
              <NavLink href="#how-it-works">How it Works</NavLink>
              <NavLink href="#find-doctor" icon={<MapPin size={16} />}>Find Doctor</NavLink>
              <NavLink href="#tips" icon={<BookOpen size={16} />}>Skin Care Tips</NavLink>
              <NavLink href="#contact">Contact</NavLink>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-bold text-slate-800">{user.fullName}</p>
                  <p className="text-[10px] text-slate-500">{user.email}</p>
                </div>
                <button
                  onClick={onLogout}
                  className="rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-bold text-slate-600 transition-all hover:bg-slate-50 active:scale-95"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={onSignIn}
                className="rounded-xl bg-teal-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-teal-500/20 transition-all hover:bg-teal-600 active:scale-95"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

function NavLink({ href, children, icon }: { href: string; children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <a
      href={href}
      className="flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-teal-600"
    >
      {icon}
      {children}
    </a>
  );
}
