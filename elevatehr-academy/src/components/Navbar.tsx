import { useState, useEffect } from 'react';
import { Menu, X, Award, Phone, CheckSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PageType } from '../App';
import Logo from './Logo';

interface NavbarProps {
  activePage: PageType;
  onPageChange: (page: PageType, sectionId?: string) => void;
}

export default function Navbar({ activePage, onPageChange }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { id: PageType; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'courses', label: 'Courses' },
    { id: 'placement', label: 'Placement Services' },
    { id: 'library', label: 'Self Study Library' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleLinkClick = (page: PageType, id?: string) => {
    setIsOpen(false);
    onPageChange(page, id);
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-md shadow-sm border-b border-slate-200/50 py-2.5'
          : 'bg-white/50 backdrop-blur-sm border-b border-slate-200/10 py-3.5 sm:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo / Branding */}
          <div
            id="nav-logo-container"
            className="flex items-center gap-2 cursor-pointer group shrink-0"
            onClick={() => handleLinkClick('home')}
          >
            <div className="bg-white p-1 rounded-full shadow-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-105 border border-slate-100">
              <Logo size={42} />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-lg sm:text-xl font-extrabold text-navy tracking-tight leading-none font-display">
                Elevate<span className="text-gold">HR</span> Academy
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links (all 7 separate pages) */}
          <div id="desktop-menu" className="hidden lg:flex items-center gap-5 xl:gap-6 font-display font-semibold">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-[11px] xl:text-xs uppercase tracking-wider transition-colors duration-250 cursor-pointer relative py-1 ${
                    isActive ? 'text-navy font-black' : 'text-slate-600 hover:text-navy'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-[-2px] left-0 right-0 h-0.5 bg-gold rounded-full"></span>
                  )}
                </button>
              );
            })}

            {/* CTA Button: Apply Now in Accent Gold with Navy text */}
            <button
              id="nav-apply-btn"
              onClick={() => handleLinkClick('contact')}
              className="bg-gold hover:bg-gold/90 text-navy font-extrabold px-4 py-2 rounded-xl text-[11px] tracking-wider uppercase transition-all duration-200 shadow hover:shadow-md cursor-pointer shrink-0"
            >
              Enroll Now
            </button>
          </div>

          {/* Mobile/Tablet Menu Button Toggle */}
          <div id="mobile-menu-btn-container" className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => handleLinkClick('contact')}
              className="bg-gold text-navy font-black px-3 py-1.5 rounded-lg text-[10px] uppercase tracking-wide shadow-sm"
            >
              Enroll
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="text-navy hover:text-navy/85 p-1 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation (7 separate items stacked cleanly) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden bg-white/95 backdrop-blur-lg border-b border-slate-200/50 shadow-lg"
          >
            <div className="px-4 pt-2.5 pb-6 space-y-1.5">
              {navLinks.map((link) => {
                const isActive = activePage === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className={`block w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold font-display uppercase tracking-wider transition-all ${
                      isActive
                        ? 'bg-navy text-gold font-extrabold border-l-4 border-gold pl-2.5 shadow-sm'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}

              <div className="pt-3.5 border-t border-slate-100/50">
                <button
                  onClick={() => handleLinkClick('contact')}
                  className="w-full bg-gold hover:bg-gold/90 text-navy py-3 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-1.5 shadow-md"
                >
                  <CheckSquare size={13} className="stroke-[2.5]" />
                  <span>Enrolment & Admissions</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
