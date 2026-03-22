import React from 'react';
import { Stethoscope, Github, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 pt-20 pb-10 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500 text-white">
                <Stethoscope size={20} />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">SmartSkinAI</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Revolutionizing dermatological care through advanced AI technology. 
              Get instant analysis and professional guidance.
            </p>
            <div className="flex gap-4">
              <SocialLink icon={<Twitter size={18} />} />
              <SocialLink icon={<Github size={18} />} />
              <SocialLink icon={<Linkedin size={18} />} />
              <SocialLink icon={<Instagram size={18} />} />
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-sm">
              <li><FooterLink href="#how-it-works">How it Works</FooterLink></li>
              <li><FooterLink href="#">AI Technology</FooterLink></li>
              <li><FooterLink href="#">Pricing</FooterLink></li>
              <li><FooterLink href="#">Mobile App</FooterLink></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Resources</h4>
            <ul className="space-y-4 text-sm">
              <li><FooterLink href="#tips">Skin Care Tips</FooterLink></li>
              <li><FooterLink href="#find-doctor">Find Doctor</FooterLink></li>
              <li><FooterLink href="#">Blog</FooterLink></li>
              <li><FooterLink href="#">Help Center</FooterLink></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm">
              <li><FooterLink href="#">Privacy Policy</FooterLink></li>
              <li><FooterLink href="#">Terms of Service</FooterLink></li>
              <li><FooterLink href="#">Cookie Policy</FooterLink></li>
              <li><FooterLink href="#">HIPAA Compliance</FooterLink></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2026 SmartSkinAI Inc. All rights reserved.</p>
          <p>Designed for professional dermatological guidance.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="hover:text-teal-400 transition-colors">
      {children}
    </a>
  );
}

function SocialLink({ icon }: { icon: React.ReactNode }) {
  return (
    <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 hover:bg-teal-500 hover:text-white transition-all">
      {icon}
    </a>
  );
}
