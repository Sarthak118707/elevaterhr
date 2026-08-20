import { Home, BookOpen, Library, Image, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { PageType } from '../App';

interface BottomPillNavProps {
  activePage: PageType;
  onPageChange: (page: PageType) => void;
}

export default function BottomPillNav({ activePage, onPageChange }: BottomPillNavProps) {
  const navItems = [
    {
      id: 'home' as const,
      label: 'Home',
      icon: Home,
    },
    {
      id: 'courses' as const,
      label: 'Courses',
      icon: BookOpen,
    },
    {
      id: 'library' as const,
      label: 'Library',
      icon: Library,
    },
    {
      id: 'gallery' as const,
      label: 'Gallery',
      icon: Image,
    },
    {
      id: 'contact' as const,
      label: 'Enquiry',
      icon: MessageSquare,
    },
  ];

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none font-sans">
      <motion.nav
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="pointer-events-auto flex items-center justify-between sm:justify-start gap-1 bg-navy/90 backdrop-blur-xl px-2 py-1.5 rounded-full shadow-[0_12px_32px_rgba(10,31,64,0.3)] border border-white/10 w-full max-w-md"
      >
        {navItems.map((item) => {
          const IconComp = item.icon;
          const isActive = activePage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className="relative flex-1 sm:flex-initial flex items-center justify-center gap-1 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full cursor-pointer group transition-all focus:outline-none"
            >
              {/* Sliding Highlight Background */}
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-gold rounded-full -z-10 shadow-sm"
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}

              {/* Icon Container with subtle bouncy animations */}
              <motion.div
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                className="relative shrink-0"
              >
                <IconComp
                  size={15}
                  className={`transition-colors duration-250 stroke-[2.2] ${
                    isActive ? 'text-navy' : 'text-slate-300 group-hover:text-gold'
                  }`}
                />
              </motion.div>

              {/* Text Label - Dynamically opens only on active state */}
              <span
                className={`text-[9px] sm:text-[10px] font-black uppercase tracking-wider font-display transition-all duration-250 leading-none ${
                  isActive
                    ? 'text-navy max-w-[80px] opacity-100 ml-1 block'
                    : 'text-slate-300 group-hover:text-gold max-w-0 opacity-0 overflow-hidden hidden sm:inline-block'
                }`}
              >
                {item.label}
              </span>

              {/* Touch tooltip helper for inactive desk screens */}
              {!isActive && (
                <div className="absolute bottom-14 left-1/2 -translate-x-1/2 bg-navy border border-white/10 px-3 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none hidden md:block whitespace-nowrap shadow-xl">
                  <p className="text-[10px] font-black tracking-widest text-gold uppercase leading-none">{item.label}</p>
                </div>
              )}
            </button>
          );
        })}
      </motion.nav>
    </div>
  );
}
