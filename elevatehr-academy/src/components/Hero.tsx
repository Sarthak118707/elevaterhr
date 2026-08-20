import { Phone, GraduationCap, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import Logo from './Logo';

interface HeroProps {
  onPageChange: (page: 'home' | 'about' | 'courses' | 'placement' | 'library' | 'gallery' | 'contact') => void;
  onEnrollClick: (courseName: string) => void;
}

export default function Hero({ onPageChange, onEnrollClick }: HeroProps) {
  // WhatsApp Link generator
  const getWhatsAppLink = (msg: string) => {
    const message = encodeURIComponent(msg);
    return `https://wa.me/917507116488?text=${message}`;
  };

  return (
    <section
      id="hero"
      className="relative min-h-[85vh] flex items-center justify-center bg-white pt-6 sm:pt-10 pb-12 overflow-hidden"
    >
      {/* Subtle light background circles for premium texture */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-navy/5 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-gold/5 rounded-full blur-3xl -z-10" />

      {/* Corporate grid overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#0B3D91_0.5px,transparent_0.5px)] [background-size:24px_24px] opacity-[0.03] -z-20" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 py-8 sm:py-12">
        
        {/* Animated Custom Logo placement at the center */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 120, delay: 0.1 }}
          className="flex justify-center mb-6"
        >
          <div className="relative group cursor-pointer" onClick={() => onPageChange('about')}>
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-gold to-navy rounded-full blur opacity-25 group-hover:opacity-45 transition-all duration-300"></div>
            <div className="relative bg-white p-1 rounded-full border border-slate-100 shadow-md">
              <Logo size={140} />
            </div>
          </div>
        </motion.div>

        {/* Heading: ElevateHR Academy */}
        <motion.h1
          id="hero-title-main"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl font-black text-navy tracking-tight leading-tight mb-2 font-display"
        >
          ElevateHR Academy
        </motion.h1>

        {/* Tagline: Build Your Confidence. Build Your Career. */}
        <motion.h2
          id="hero-tagline"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gold tracking-tight leading-tight mb-4 font-display"
        >
          Build Your Confidence. Build Your Career.
        </motion.h2>

        {/* Subheading: Personality Development | Interview Preparation | Job Placement Assistance */}
        <motion.p
          id="hero-subheading"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-slate-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-8 font-semibold font-sans tracking-wide leading-relaxed"
        >
          Personality Development <span className="text-gold font-bold mx-1">|</span> Interview Preparation <span className="text-gold font-bold mx-1">|</span> Job Placement Assistance
        </motion.p>

        {/* Premium CTA Buttons styled exactly as requested */}
        <motion.div
          id="hero-buttons-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md sm:max-w-4xl mx-auto"
        >
          {/* Button 1: Enroll Now -> Gold button with Navy text */}
          <motion.button
            id="hero-btn-enroll"
            onClick={() => onEnrollClick('General Admission')}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto bg-gold hover:bg-gold/90 text-navy font-black px-8 py-4 rounded-2xl font-black flex items-center justify-center gap-2 shadow-md hover:shadow-lg cursor-pointer transition-all duration-200 uppercase text-xs sm:text-sm tracking-wider font-display"
          >
            <GraduationCap size={18} className="stroke-[2.5]" />
            <span>Enroll Now</span>
          </motion.button>

          {/* Button 2: Book Free Demo -> White button with Navy border */}
          <motion.button
            id="hero-btn-demo"
            onClick={() => {
              onEnrollClick('Free Demo Class Request');
            }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto bg-slate-50 hover:bg-slate-100 text-navy font-black px-8 py-4 rounded-2xl flex items-center justify-center gap-2 shadow-sm hover:shadow-md cursor-pointer transition-all duration-200 uppercase text-xs sm:text-sm tracking-wider font-display border-2 border-navy/20"
          >
            <Sparkles size={16} className="text-gold" />
            <span>Book Free Demo</span>
          </motion.button>

          {/* Button 3: Contact Us -> Navy Blue button with white text */}
          <motion.button
            id="hero-btn-contact-us"
            onClick={() => onPageChange('contact')}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto bg-navy text-white hover:bg-navy/95 px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-md hover:shadow-lg cursor-pointer transition-all duration-200 uppercase text-xs sm:text-sm tracking-wider font-display border border-white/10"
          >
            <Phone size={16} />
            <span>Contact Us</span>
          </motion.button>
        </motion.div>

        {/* Sub-hero trust building stats brief */}
        <motion.div
          id="hero-stats-row"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="mt-12 pt-8 border-t border-slate-100 flex justify-center gap-8 sm:gap-12 text-slate-500 text-xs sm:text-sm font-semibold font-sans"
        >
          <div className="flex flex-col items-center">
            <span className="text-xl sm:text-2xl font-bold text-navy font-display">15+</span>
            <span className="text-[10px] sm:text-xs text-slate-400 mt-0.5">Years HR Experience</span>
          </div>
          <div className="w-px h-8 bg-slate-200 self-center"></div>
          <div className="flex flex-col items-center">
            <span className="text-xl sm:text-2xl font-bold text-navy font-display">100%</span>
            <span className="text-[10px] sm:text-xs text-slate-400 mt-0.5">Career Guidance</span>
          </div>
          <div className="w-px h-8 bg-slate-200 self-center"></div>
          <div className="flex flex-col items-center">
            <span className="text-xl sm:text-2xl font-bold text-navy font-display">Practical</span>
            <span className="text-[10px] sm:text-xs text-slate-400 mt-0.5">Learning Focus</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
