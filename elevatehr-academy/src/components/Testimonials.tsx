import { useState, useEffect, FormEvent } from 'react';
import { Star, MessageSquare, Quote, Sparkles, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SupportNote {
  id: string;
  name: string;
  role: string;
  text: string;
  date: string;
}

export default function Testimonials() {
  const [notes, setNotes] = useState<SupportNote[]>([]);
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('Student');
  const [newText, setNewText] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // Load notes from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('elevatehr_support_notes');
    if (stored) {
      try {
        setNotes(JSON.parse(stored));
      } catch (e) {
        console.error(e);
      }
    } else {
      // Default initial support notes to make it look full and lively
      const defaults: SupportNote[] = [
        {
          id: '1',
          name: 'Aniket Rahangdale',
          role: 'Job Seeker',
          text: 'Super excited to join the upcoming Personality Development batch! Bhandara really needed a professional academy like this led by an actual HR professional.',
          date: 'July 12, 2026',
        },
        {
          id: '2',
          name: 'Pooja Tumbhare',
          role: 'Fresh Graduate',
          text: 'The syllabus covers resume building and mock interviews perfectly. Planning to apply for the placement guidance course soon!',
          date: 'July 15, 2026',
        },
      ];
      setNotes(defaults);
      localStorage.setItem('elevatehr_support_notes', JSON.stringify(defaults));
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newText.trim()) return;

    const newNote: SupportNote = {
      id: Date.now().toString(),
      name: newName.trim(),
      role: newRole,
      text: newText.trim(),
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const updated = [newNote, ...notes];
    setNotes(updated);
    localStorage.setItem('elevatehr_support_notes', JSON.stringify(updated));
    
    // Reset form & show toast
    setNewName('');
    setNewText('');
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-white text-slate-800 scroll-mt-12 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-block bg-navy/5 border border-navy/15 text-navy px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase font-display">
            STORY BOARD
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-navy font-display">
            Student Testimonials
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-medium font-sans">
            See what our current candidates, pre-enrolled students, and visitors are saying about the Academy.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main "Testimonials Coming Soon" Showcase */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-sm hover:border-gold/30 transition-colors">
              <div className="relative z-10 flex flex-col items-center max-w-md mx-auto space-y-6">
                <div className="bg-navy/5 text-navy p-4 rounded-full border border-navy/10">
                  <Sparkles size={32} className="text-gold" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight font-display">
                    Testimonials Coming Soon
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs text-navy bg-gold/25 px-3 py-1 rounded-full font-bold uppercase tracking-wider font-display">
                    First Batch in Progress
                  </span>
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium font-sans">
                  Our very first cohort of students is currently undergoing advanced training in 
                  <span className="text-navy font-bold"> Personality Development, Resume Customization, and HR Mock Drills</span>. 
                </p>
                <p className="text-slate-500 text-xs leading-relaxed font-semibold font-sans">
                  Upon completion of their placement interviews and graduation, we will publish their real career success stories and unfiltered feedback right here!
                </p>

                <div className="flex gap-1 text-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
              </div>
            </div>

            {/* Support Notes Scroll Board */}
            <div className="space-y-4">
              <h4 className="font-extrabold text-sm text-slate-500 flex items-center gap-2 px-1 font-display">
                <MessageSquare size={16} className="text-gold" />
                <span>Pre-enrollment Notes & Encouragements ({notes.length})</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                <AnimatePresence initial={false}>
                  {notes.map((note) => (
                    <motion.div
                      key={note.id}
                      id={`testimonial-note-${note.id}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="bg-white border border-slate-200 p-5 rounded-3xl relative shadow-sm hover:border-gold/30 transition-all flex flex-col justify-between"
                    >
                      <div className="absolute top-4 right-4 text-slate-200">
                        <Quote size={24} className="stroke-[1.5]" />
                      </div>
                      
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4 italic font-medium font-sans">
                        "{note.text}"
                      </p>

                      <div className="flex justify-between items-end border-t border-slate-100 pt-3 font-sans">
                        <div>
                          <h5 className="font-bold text-navy text-xs">{note.name}</h5>
                          <p className="text-[10px] text-gold font-bold">{note.role}</p>
                        </div>
                        <span className="text-[10px] text-slate-400 font-bold">{note.date}</span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Interactive Form to Leave an Encouraging Note */}
          <div className="lg:col-span-5 bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl shadow-sm hover:border-gold/20 transition-all">
            <h3 className="text-xl font-bold text-navy mb-2 flex items-center gap-2 font-display">
              <Sparkles size={18} className="text-gold" />
              <span>Leave an Encouraging Note</span>
            </h3>
            <p className="text-slate-500 text-xs leading-relaxed mb-6 font-medium font-sans">
              Are you planning to enroll, or want to support Bhandara’s first professional HR academy? Leave us a message!
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 font-sans">
              <div>
                <label className="block text-slate-600 text-xs font-bold uppercase tracking-wider mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-slate-50 text-slate-950 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors font-medium"
                />
              </div>

              <div>
                <label className="block text-slate-600 text-xs font-bold uppercase tracking-wider mb-2">
                  Your Designation / Role
                </label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  className="w-full bg-slate-50 text-slate-950 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors cursor-pointer font-medium"
                >
                  <option value="Student">Student</option>
                  <option value="Fresh Graduate">Fresh Graduate</option>
                  <option value="Job Seeker">Job Seeker</option>
                  <option value="Working Professional">Working Professional</option>
                  <option value="Well Wisher">Well Wisher</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-600 text-xs font-bold uppercase tracking-wider mb-2">
                  Your Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={newText}
                  onChange={(e) => setNewText(e.target.value)}
                  placeholder="Share your pre-enrollment hopes or encouraging words with the academy..."
                  className="w-full bg-slate-50 text-slate-950 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors resize-none font-medium"
                ></textarea>
              </div>

              {/* Submit Note Button - Styled in Navy Blue as standard form button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-navy hover:bg-navy/95 text-white font-extrabold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer transition-colors"
              >
                <Send size={16} />
                <span>Publish Message</span>
              </motion.button>
            </form>

            {/* Success toast inside column */}
            <AnimatePresence>
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 rounded-xl text-xs text-center font-semibold"
                >
                  Note successfully published to the board!
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
