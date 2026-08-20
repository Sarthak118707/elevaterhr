import { useState, MouseEvent } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight, Grid } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Import centralized image configuration
import { ACADEMY_IMAGES } from '../assets/images';

interface GalleryPic {
  id: number;
  title: string;
  category: string;
  src: string;
  description: string;
}

export default function Gallery() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const pictures: GalleryPic[] = [
    {
      id: 1,
      title: 'Interactive Personality Classroom',
      category: 'Classroom View',
      src: ACADEMY_IMAGES.classroomView,
      description: 'Fully equipped modern classroom with comfortable tablet chairs and motivational environment to remove general stage fear.',
    },
    {
      id: 2,
      title: 'HR Simulation Interview Cabin',
      category: 'Interview Cabin',
      src: ACADEMY_IMAGES.interviewCabin,
      description: 'Our corporate discussion cabin designed to simulate rigorous technical and HR mock interviews.',
    },
    {
      id: 3,
      title: 'Admissions Office & Front Desk',
      category: 'Reception Area',
      src: ACADEMY_IMAGES.receptionLobby,
      description: 'Our welcoming reception counter representing corporate professionalism, where career diagnostics are conducted.',
    },
    {
      id: 4,
      title: 'Premium Abhyashika Cabins',
      category: 'Study Library (Abhyashika)',
      src: ACADEMY_IMAGES.studyLibrary,
      description: 'Quiet, partitioned individual desks with comfortable seating for civil service, banking, and placement studies.',
    },
  ];

  const handlePrev = (e: MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx === null) return;
    setSelectedIdx(selectedIdx === 0 ? pictures.length - 1 : selectedIdx - 1);
  };

  const handleNext = (e: MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx === null) return;
    setSelectedIdx(selectedIdx === pictures.length - 1 ? 0 : selectedIdx + 1);
  };

  return (
    <section id="gallery" className="py-12 sm:py-16 bg-white text-slate-800 scroll-mt-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-block bg-navy/5 border border-navy/15 text-navy px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase font-display">
            CAMPUS SHOWCASE
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-navy font-display">
            Academy Gallery
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Browse high-contrast actual photos of our premium training facilities, classrooms, silent library zones, and interview zones in Bhandara.
          </p>
        </div>

        {/* Gallery Grid of 4 items */}
        <motion.div
          layout
          id="gallery-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {pictures.map((pic, idx) => (
              <motion.div
                layout
                key={pic.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedIdx(idx)}
                className="group relative overflow-hidden rounded-3xl bg-slate-100 aspect-[4/3] shadow-sm hover:shadow-xl cursor-pointer transition-all duration-300 border border-slate-200"
              >
                {/* Image */}
                <img
                  src={pic.src}
                  alt={pic.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <span className="text-gold text-[10px] font-bold uppercase tracking-wider mb-0.5 font-display">
                    {pic.category}
                  </span>
                  <h4 className="text-white font-bold text-sm mb-1.5 flex items-center gap-1.5 font-display">
                    <span>{pic.title}</span>
                    <Maximize2 size={12} className="text-gold" />
                  </h4>
                  <p className="text-slate-200 text-[11px] line-clamp-2 leading-relaxed font-sans">
                    {pic.description}
                  </p>
                </div>

                {/* Touch device helper */}
                <div className="absolute bottom-3 right-3 bg-navy/80 backdrop-blur-sm text-gold px-2 py-1 rounded-lg text-[9px] font-black tracking-wider uppercase sm:hidden font-display">
                  View Room
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedIdx !== null && pictures[selectedIdx] && (
            <motion.div
              id="gallery-lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedIdx(null)}
              className="fixed inset-0 bg-navy/98 z-55 flex flex-col items-center justify-center p-4 sm:p-8"
            >
              {/* Close Button */}
              <button
                id="lightbox-close"
                onClick={() => setSelectedIdx(null)}
                className="absolute top-4 right-4 bg-white/10 text-white p-2.5 rounded-full hover:bg-white/20 transition-colors focus:outline-none z-55 cursor-pointer"
                aria-label="Close Gallery"
              >
                <X size={24} />
              </button>

              {/* Navigation Left */}
              <button
                id="lightbox-prev"
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full hover:text-gold transition-all focus:outline-none z-55 cursor-pointer hidden sm:block"
                aria-label="Previous Image"
              >
                <ChevronLeft size={28} className="stroke-[2.5]" />
              </button>

              {/* Navigation Right */}
              <button
                id="lightbox-next"
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full hover:text-gold transition-all focus:outline-none z-55 cursor-pointer hidden sm:block"
                aria-label="Next Image"
              >
                <ChevronRight size={28} className="stroke-[2.5]" />
              </button>

              {/* Main Content Box */}
              <motion.div
                id="lightbox-content"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-4xl w-full flex flex-col bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200"
              >
                {/* Image panel */}
                <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-slate-950 flex items-center justify-center">
                  <img
                    src={pictures[selectedIdx].src}
                    alt={pictures[selectedIdx].title}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                {/* Description bar */}
                <div className="p-6 bg-white border-t border-slate-100 flex flex-col sm:flex-row gap-4 justify-between items-start">
                  <div className="space-y-1">
                    <span className="text-gold font-bold text-xs uppercase tracking-wider font-display">
                      {pictures[selectedIdx].category}
                    </span>
                    <h3 className="text-navy font-bold text-lg font-display">
                      {pictures[selectedIdx].title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans font-medium">
                      {pictures[selectedIdx].description}
                    </p>
                  </div>

                  <div className="bg-navy/5 px-3 py-1.5 rounded-lg border border-navy/10 text-[10px] text-navy font-mono font-bold whitespace-nowrap self-end sm:self-center font-display">
                    IMAGE {selectedIdx + 1} OF {pictures.length}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
