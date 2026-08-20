import { Clock, CheckCircle2, Sparkles, GraduationCap, Zap, Award, Tag } from 'lucide-react';
import { motion } from 'motion/react';

interface MainCourse {
  title: string;
  duration: string;
  idealFor: string;
  badge: string;
  isPopular?: boolean;
  regularFee: string;
  launchOffer: string;
  includes: string[];
  ctaText: string;
}

interface CoursesPageProps {
  onEnquire: (courseName: string) => void;
}

export default function CoursesPage({ onEnquire }: CoursesPageProps) {
  const mainCourses: MainCourse[] = [
    {
      title: '30-Day Personality Development & Job Readiness',
      duration: '30 Days',
      idealFor: 'Students, Freshers & Job Seekers',
      badge: 'Fast-Track Readiness',
      isPopular: false,
      regularFee: '₹2,999',
      launchOffer: '₹2,499',
      includes: [
        'Personality Development & Self-Confidence',
        'Spoken English & Basic Grammar',
        'Communication Skills',
        'Body Language & Professional Etiquette',
        'Public Speaking',
        'Interview Preparation',
        'Resume Building',
        'Group Discussion Skills',
        'Mock Interview',
        'Workplace Readiness',
        'Daily Activities & Practical Practice',
      ],
      ctaText: 'ENROLL NOW',
    },
    {
      title: '90-Day Advanced Personality Development & Career Program',
      duration: '90 Days',
      idealFor: 'Students & Job Seekers who want complete personality and career development',
      badge: 'Flagship Career Program',
      isPopular: true,
      regularFee: '₹6,999',
      launchOffer: '₹5,999',
      includes: [
        'Advanced Personality Development',
        'Fluent Spoken English & Accent Neutralization',
        'Professional Communication & Presentation Skills',
        'Body Language, Dress Code & Grooming',
        'Public Speaking & Stage Fear Removal',
        'Advanced Interview Preparation',
        'High-Impact Resume & LinkedIn Profile Building',
        'Group Discussion & Debate Skills',
        'Multiple Mock Interviews with Feedback',
        'Workplace Ethics, Etiquette & Corporate Culture',
        'Leadership & Teamwork Skills',
        'Daily Practical Sessions & Confidence Drills',
        'Job Placement Support & Guidance',
      ],
      ctaText: 'ENROLL NOW',
    },
  ];

  return (
    <div id="courses-page" className="py-12 sm:py-20 bg-slate-50 text-slate-800 font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-navy/5 border border-navy/15 text-navy px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase font-display">
            <Sparkles size={14} className="text-gold" />
            <span>Structured Flagship Programs</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-navy font-display">
            Our Main Training Programs
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            All soft skills, resume building, spoken English, and mock interviews are seamlessly integrated into our two comprehensive programs.
          </p>
        </div>

        {/* 2 Flagship Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {mainCourses.map((course, idx) => (
            <motion.div
              key={idx}
              id={`course-card-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className={`bg-white rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 relative ${
                course.isPopular
                  ? 'border-2 border-gold shadow-xl shadow-gold/10'
                  : 'border border-slate-200/80 shadow-md hover:shadow-xl hover:border-gold/50'
              }`}
            >
              {course.isPopular && (
                <div className="bg-gold text-navy text-[11px] font-black uppercase tracking-widest text-center py-1.5 px-4 font-display flex items-center justify-center gap-1.5">
                  <Award size={14} className="stroke-[3]" />
                  <span>Most Recommended Program</span>
                </div>
              )}

              {/* Card Header */}
              <div className="p-6 sm:p-8 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 opacity-10 pointer-events-none">
                  <GraduationCap size={160} />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 bg-gold/20 text-gold border border-gold/30 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider font-display">
                    <Tag size={12} />
                    {course.badge}
                  </span>
                  <div className="inline-flex items-center gap-1.5 text-slate-300 text-xs font-bold font-mono bg-white/10 px-3 py-1 rounded-full">
                    <Clock size={14} className="text-gold" />
                    <span>Duration: {course.duration}</span>
                  </div>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display leading-tight mb-3">
                  {course.title}
                </h2>

                <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed bg-white/5 p-3 rounded-xl border border-white/10">
                  <strong className="text-gold">Ideal For:</strong> {course.idealFor}
                </p>
              </div>

              {/* Pricing Section */}
              <div className="px-6 sm:px-8 py-5 bg-amber-50/60 border-b border-amber-100 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] uppercase tracking-wider font-bold text-slate-500 font-display">
                    Regular Fee: <span className="line-through text-slate-400 font-normal">{course.regularFee}</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-navy font-display flex items-center gap-2">
                    <span>{course.launchOffer}</span>
                    <span className="bg-emerald-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider font-display">
                      Launch Offer
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[11px] text-emerald-700 font-bold bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg inline-block">
                    Limited Seats Open
                  </span>
                </div>
              </div>

              {/* Program Includes Checklist */}
              <div className="p-6 sm:p-8 space-y-4 flex-1">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2 font-display">
                  <Zap size={15} className="text-gold" />
                  <span>Program Includes ({course.includes.length} Modules)</span>
                </h3>

                <ul className="space-y-2.5">
                  {course.includes.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium leading-normal">
                      <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5 stroke-[2.5]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer Button */}
              <div className="p-6 sm:p-8 pt-0">
                <button
                  id={`enroll-btn-${idx}`}
                  onClick={() => onEnquire(course.title)}
                  className={`w-full font-extrabold py-4 px-6 rounded-2xl text-sm uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-md flex items-center justify-center gap-2 font-display ${
                    course.isPopular
                      ? 'bg-gold hover:bg-gold/90 text-navy hover:shadow-gold/30'
                      : 'bg-navy hover:bg-navy/90 text-white hover:text-gold'
                  }`}
                >
                  <span>{course.ctaText}</span>
                  <Sparkles size={16} />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Free Career Guidance Reassurance Banner */}
        <div className="bg-navy text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-navy/30">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="space-y-2 text-center md:text-left max-w-2xl">
              <h3 className="text-lg sm:text-xl font-extrabold text-gold font-display flex items-center gap-2 justify-center md:justify-start">
                <Award size={20} className="stroke-[2.5]" />
                Unsure Which Program Suits Your Career Goals?
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Book a 1-on-1 free career counseling session with Founder Ashitkumar Badge (15+ Yrs HR Leadership Experience). We analyze your current profile and recommend the exact batch for you.
              </p>
            </div>
            <button
              id="free-counselling-cta"
              onClick={() => onEnquire('Free Career Counselling')}
              className="bg-gold hover:bg-gold/90 text-navy font-black px-6 py-4 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg whitespace-nowrap font-display shrink-0 cursor-pointer"
            >
              Book Free Career Counselling
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

