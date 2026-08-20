import { Award, ShieldCheck, Mail, Phone, MapPin, Milestone, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';

// Import centralized image configuration
import { ACADEMY_IMAGES } from '../assets/images';

export default function Trainer() {
  return (
    <section id="trainer" className="py-16 sm:py-24 bg-slate-50 text-slate-800 scroll-mt-12 overflow-hidden relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-block bg-navy/5 border border-navy/15 text-navy px-3.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase font-display">
            LEAD MENTOR
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-navy font-display">
            Meet Your Expert Trainer
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Learn directly from the expert who has 15+ years of experience screening resumes, conducting interviews, and building corporate teams.
          </p>
        </div>

        {/* Trainer Profile Card */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 lg:p-12 shadow-sm relative overflow-hidden hover:border-gold/35 transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Image Box */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group max-w-md w-full">
                {/* Decorative border frame */}
                <div className="absolute -inset-2 bg-gradient-to-tr from-gold via-amber-400 to-navy rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
                
                <div className="relative bg-white rounded-3xl p-3 border-2 border-gold/40 shadow-xl">
                  <img
                    src={ACADEMY_IMAGES.trainerProfile}
                    alt="Ashitkumar Raju Badge - Founder, ElevateHR Academy"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-square object-cover rounded-2xl shadow-md transition-all duration-500"
                  />
                  
                  {/* Floating Trust Indicator in Brand Gold with Navy text */}
                  <div className="absolute -bottom-4 right-6 bg-gold text-navy font-black px-5 py-1.5 rounded-full text-xs shadow-lg uppercase tracking-wider flex items-center gap-1.5 font-display border border-navy/20">
                    <ShieldCheck size={16} className="stroke-[3]" />
                    <span>Founder Profile</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Information */}
            <div className="lg:col-span-7 space-y-6 text-slate-700">
              <div className="space-y-2">
                <span className="text-gold font-bold tracking-widest text-xs uppercase block font-display">
                  FOUNDER & PRINCIPAL MENTOR
                </span>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight font-display">
                  Ashitkumar Raju Badge
                </h3>
                <p className="text-slate-500 font-bold text-sm">
                  15+ Years of HR & Recruitment Experience | MBA | HR Professional | Career Coaching
                </p>
              </div>

              <div className="h-px bg-slate-100 my-4"></div>

              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                <p>
                  As the founder of ElevateHR Academy, I have <span className="text-navy font-bold underline decoration-gold underline-offset-4 decoration-2">15+ years of experience in human resources, corporate recruitment, and career coaching</span>.
                  Throughout my staffing career, I noticed that thousands of brilliant students fail to secure positions simply because of a lack of confidence, stage fright, or resume errors.
                </p>
                <p>
                  I founded ElevateHR Academy in Bhandara to bring premium-quality, executive soft skills and mock drills training at affordable fees, creating employment-ready candidates who stand out instantly to top recruiters.
                </p>
              </div>

              {/* Educational Qualifications Sub-Card */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/60 space-y-3">
                <h4 className="text-xs font-black text-navy uppercase tracking-widest flex items-center gap-1.5 font-display">
                  <GraduationCap size={15} className="text-gold" />
                  <span>Educational Qualifications</span>
                </h4>
                <ul className="space-y-2 text-xs text-slate-600 font-bold">
                  <li className="flex items-start gap-1.5">
                    <span className="text-gold">•</span>
                    <span>MBA — Savitribai Phule Pune University</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-gold">•</span>
                    <span>B.Sc. in Hospitality — Punjab Technical University</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-gold">•</span>
                    <span>Diploma in Human Resources — AEC Business School, Singapore</span>
                  </li>
                </ul>
              </div>

              {/* Quick Credentials list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs sm:text-sm font-semibold text-slate-800">
                <div className="flex items-center gap-2.5">
                  <Award size={18} className="text-gold" />
                  <span>15+ Years HR Industry Leadership</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Milestone size={18} className="text-gold" />
                  <span>MBA HR Post-Graduation</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck size={18} className="text-gold" />
                  <span>Professional Career Mentor</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin size={18} className="text-gold" />
                  <span>Located in Bhandara, Maharashtra</span>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
