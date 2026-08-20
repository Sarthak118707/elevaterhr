import React from 'react';
import { ShieldCheck, MessageSquare, Instagram, Facebook, Phone } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  onPageChange: (page: 'home' | 'about' | 'courses' | 'placement' | 'library' | 'gallery' | 'contact') => void;
}

export default function Footer({ onPageChange }: FooterProps) {
  const getWhatsAppLink = () => {
    const message = encodeURIComponent(
      "Hello ElevateHR Academy! I visited your website and would like to seek admission details."
    );
    return `https://wa.me/917507116488?text=${message}`;
  };

  return (
    <footer id="main-footer" className="bg-navy text-white pt-16 pb-8 border-t border-white/10 font-sans relative overflow-hidden">
      {/* Subtle glowing gold background effect */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Upper footer: Logo, About, and Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Column 1: Brand details and logo */}
          <div className="md:col-span-5 space-y-5 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 cursor-pointer" onClick={() => onPageChange('home')}>
              <div className="bg-white p-1 rounded-full shadow-md">
                <Logo size={60} />
              </div>
              <div className="text-left">
                <span className="text-xl font-black text-white tracking-tight font-display block leading-none">
                  Elevate<span className="text-gold font-bold">HR</span> Academy
                </span>
              </div>
            </div>
            
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-sm mx-auto md:mx-0 font-medium">
              Transforming students, freshers, and job-seekers into confident professionals. Guided by Human Resources & Recruitment experts with 15+ years of active industry experience.
            </p>
            
            {/* Social media connections */}
            <div className="flex items-center justify-center md:justify-start gap-4 pt-2">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-whatsapp-green hover:text-white p-2.5 rounded-full text-gold transition-all duration-350"
                title="Connect on WhatsApp"
              >
                <MessageSquare size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-gradient-to-tr hover:from-pink-500 hover:to-orange-500 hover:text-white p-2.5 rounded-full text-gold transition-all duration-350"
                title="Follow on Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-blue-600 hover:text-white p-2.5 rounded-full text-gold transition-all duration-350"
                title="Connect on Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="tel:7507116488"
                className="bg-white/10 hover:bg-gold hover:text-navy p-2.5 rounded-full text-gold transition-all duration-350"
                title="Call Admission Desk"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3 space-y-4 text-center md:text-left">
            <h4 className="text-sm font-black text-gold uppercase tracking-wider font-display">
              Academy Pages
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 font-semibold">
              <li>
                <button onClick={() => onPageChange('home')} className="hover:text-gold transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onPageChange('about')} className="hover:text-gold transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => onPageChange('courses')} className="hover:text-gold transition-colors">
                  Courses
                </button>
              </li>
              <li>
                <button onClick={() => onPageChange('placement')} className="hover:text-gold transition-colors">
                  Placement Services
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Utility Links */}
          <div className="md:col-span-4 space-y-4 text-center md:text-left">
            <h4 className="text-sm font-black text-gold uppercase tracking-wider font-display">
              Study & Contact
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 font-semibold">
              <li>
                <button onClick={() => onPageChange('library')} className="hover:text-gold transition-colors">
                  Self Study Library
                </button>
              </li>
              <li>
                <button onClick={() => onPageChange('gallery')} className="hover:text-gold transition-colors">
                  Gallery
                </button>
              </li>
              <li>
                <button onClick={() => onPageChange('contact')} className="hover:text-gold transition-colors text-gold underline underline-offset-4 decoration-white/20">
                  Contact Us (Get In Touch)
                </button>
              </li>
              <li>
                <div className="flex justify-center md:justify-start items-center gap-1.5 text-[11px] text-slate-400 bg-white/5 px-3.5 py-1.5 rounded-xl border border-white/10 mt-2 max-w-max">
                  <ShieldCheck size={14} className="text-gold shrink-0" />
                  <span>ISO Certified Training Center</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Horizontal Divider */}
        <div className="h-px bg-white/10"></div>

        {/* Bottom footer: Copyright and Legal */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between text-center sm:text-left text-slate-400 text-xs font-semibold">
          <div>
            <p>Copyright © {new Date().getFullYear()} ElevateHR Academy. Bhandara. MH. IN. All Rights Reserved.</p>
          </div>
          
          {/* Required legal links */}
          <div className="flex items-center gap-6 text-[11px]">
            <a href="#privacy" onClick={(e) => { e.preventDefault(); alert("Privacy Policy: Your information is safe and secure at ElevateHR Academy. We never trade or lease student data."); }} className="hover:text-gold transition-colors">
              Privacy Policy
            </a>
            <span className="text-white/20">•</span>
            <a href="#terms" onClick={(e) => { e.preventDefault(); alert("Terms & Conditions: Regular attendance is required to maximize placement support program benefits."); }} className="hover:text-gold transition-colors">
              Terms & Conditions
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
