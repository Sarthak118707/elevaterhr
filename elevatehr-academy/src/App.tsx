import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Trainer from './components/Trainer';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Contact from './components/Contact'; // Rewritten as ContactPage
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';

// Import newly created dedicated detail sub-pages
import AboutUsPage from './components/AboutUsPage';
import CoursesPage from './components/CoursesPage';
import PlacementPage from './components/PlacementPage';
import LibraryPage from './components/LibraryPage';
import BottomPillNav from './components/BottomPillNav';

// Import Icons
import { Phone, MessageSquare, ArrowUp } from 'lucide-react';

export type PageType = 'home' | 'about' | 'courses' | 'placement' | 'library' | 'gallery' | 'contact';

export default function App() {
  const [activePage, setActivePage] = useState<PageType>('home');
  const [preselectedCourse, setPreselectedCourse] = useState<string>('General Inquiry');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll for Scroll to Top visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Page switcher & scroll handler
  const handlePageChange = (page: PageType, sectionId?: string) => {
    setActivePage(page);

    setTimeout(() => {
      if (sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 150);
  };

  // Callback for quick enrollment CTA triggers
  const handleDirectCourseEnquire = (courseName: string) => {
    setPreselectedCourse(courseName);
    handlePageChange('contact');
  };

  // WhatsApp chat message helper
  const getFloatingWhatsAppUrl = () => {
    const message = encodeURIComponent(
      "Hello ElevateHR Academy! I visited your website and would like to ask some questions regarding admission."
    );
    return `https://wa.me/917507116488?text=${message}`;
  };

  return (
    <div id="elevatehr-app" className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden antialiased flex flex-col justify-between pb-24 sm:pb-28">
      
      {/* 1. Header Navigation Menu */}
      <Navbar activePage={activePage} onPageChange={handlePageChange} />

      {/* 2. Main Page Views Handler with Fade-in and micro-translate animations */}
      <main className="pt-20 flex-1">
        <AnimatePresence mode="wait">
          
          {/* HOME VIEW */}
          {activePage === 'home' && (
            <motion.div
              key="home-page-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.22 }}
              className="space-y-16 sm:space-y-24 lg:space-y-32"
            >
              <Hero
                onPageChange={(page) => handlePageChange(page)}
                onEnrollClick={(course) => handleDirectCourseEnquire(course)}
              />
              <About />
              <Services onEnquireClick={handleDirectCourseEnquire} />
              <WhyChooseUs />
              <Testimonials />
            </motion.div>
          )}

          {/* ABOUT US VIEW */}
          {activePage === 'about' && (
            <motion.div
              key="about-page-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.22 }}
            >
              <AboutUsPage />
              <Trainer />
            </motion.div>
          )}

          {/* COURSES VIEW */}
          {activePage === 'courses' && (
            <motion.div
              key="courses-page-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.22 }}
            >
              <CoursesPage onEnquire={handleDirectCourseEnquire} />
            </motion.div>
          )}

          {/* PLACEMENT SERVICES VIEW */}
          {activePage === 'placement' && (
            <motion.div
              key="placement-page-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.22 }}
            >
              <PlacementPage onEnquire={() => handleDirectCourseEnquire('Placement Services')} />
            </motion.div>
          )}

          {/* SELF STUDY LIBRARY VIEW */}
          {activePage === 'library' && (
            <motion.div
              key="library-page-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.22 }}
            >
              <LibraryPage onEnquire={() => handleDirectCourseEnquire('Self Study Library')} />
            </motion.div>
          )}

          {/* GALLERY VIEW */}
          {activePage === 'gallery' && (
            <motion.div
              key="gallery-page-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.22 }}
            >
              <Gallery />
            </motion.div>
          )}

          {/* CONTACT US VIEW */}
          {activePage === 'contact' && (
            <motion.div
              key="contact-page-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.22 }}
            >
              <Contact initialCourse={preselectedCourse} />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* 3. Global Cohesive Brand Footer */}
      <Footer onPageChange={(page) => handlePageChange(page)} />

      {/* 4. Global Floating CTA Action Widgets (WhatsApp & Direct Dial) */}
      <div className="fixed bottom-24 right-5 sm:right-6 z-40 flex flex-col gap-3 pointer-events-none">
        
        {/* Scroll To Top Button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="pointer-events-auto bg-navy hover:bg-navy/95 border border-white/10 text-gold p-3 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
              title="Scroll to Top"
            >
              <ArrowUp size={18} className="stroke-[3]" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Direct Call Button (Helpline) */}
        <motion.a
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          href="tel:7507116488"
          className="pointer-events-auto bg-gold hover:bg-gold/90 text-navy p-3.5 rounded-full shadow-[0_4px_16px_rgba(212,175,55,0.35)] border border-white/10 transition-transform hover:scale-110 active:scale-95 flex items-center justify-center cursor-pointer"
          title="Call Admission Helpline (+91 75071 16488)"
        >
          <Phone size={20} className="stroke-[3]" />
        </motion.a>

        {/* Instant WhatsApp Button */}
        <motion.a
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          href={getFloatingWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto bg-[#25D366] hover:bg-[#25D366]/90 text-white p-3.5 rounded-full shadow-[0_4px_16px_rgba(37,211,102,0.35)] border border-white/10 transition-transform hover:scale-110 active:scale-95 flex items-center justify-center cursor-pointer"
          title="Chat with Career Advisor on WhatsApp"
        >
          <MessageSquare size={20} className="fill-current stroke-none" />
        </motion.a>
        
      </div>

      {/* 5. Modern iOS-styled bottom floating Pill Navigation bar */}
      <BottomPillNav activePage={activePage} onPageChange={(page) => handlePageChange(page)} />
      
    </div>
  );
}
