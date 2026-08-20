import { Award, GraduationCap, Compass, Eye, Shield, Users, Trophy, BookOpen, Star } from 'lucide-react';
import { motion } from 'motion/react';

// Import centralized image configuration
import { ACADEMY_IMAGES } from '../assets/images';

export default function AboutUsPage() {
  const coreValues = [
    { name: 'Professionalism', desc: 'Upholding corporate standards and elite code of conduct in every interaction.', icon: Shield },
    { name: 'Integrity', desc: 'Absolute transparency, honesty, and alignment with corporate truth.', icon: Star },
    { name: 'Confidence', desc: 'Eliminating fear and anxiety to unleash your true hidden potential.', icon: Trophy },
    { name: 'Growth', desc: 'Nurturing progressive skills that multiply your career opportunities.', icon: Users },
    { name: 'Learning', desc: 'Fostering practical, real-world, hands-on masterclasses.', icon: BookOpen },
    { name: 'Success', desc: 'Empowering students to land their dream placements and succeed in corporate environments.', icon: Award },
  ];

  return (
    <div id="about-us-page" className="py-16 sm:py-24 lg:py-28 bg-slate-50 text-slate-800 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 sm:space-y-32">
        
        {/* Page Title Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-block bg-navy/5 border border-navy/15 text-navy px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase font-display">
            ABOUT ELEVATEHR
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-navy font-display">
            About ElevateHR Academy
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Bhandara’s premier institute designed to bridge the gap between academic education and real corporate hiring expectations.
          </p>
        </div>

        {/* Founder Profile - Ashitkumar Raju Badge (Placed prominently on Upper Side) */}
        <div id="founder-profile-upper" className="bg-navy text-white rounded-3xl p-8 lg:p-12 shadow-xl relative overflow-hidden border border-navy/20">
          <div className="absolute top-0 right-0 p-4 opacity-5 text-gold pointer-events-none">
            <Award size={200} className="stroke-[1]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            {/* Left Col - Profile Pic */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group max-w-sm sm:max-w-md w-full">
                <div className="absolute -inset-2 bg-gradient-to-tr from-gold to-white rounded-3xl blur opacity-25"></div>
                <div className="relative bg-[#0d2345] rounded-3xl p-3 border-2 border-gold/40 shadow-2xl">
                  <img
                    src={ACADEMY_IMAGES.trainerProfile}
                    alt="Ashitkumar Raju Badge - Founder, ElevateHR Academy"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-square object-cover rounded-2xl transition-all duration-500 shadow-xl"
                  />
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-gold text-navy font-black px-5 py-1.5 rounded-full text-xs tracking-wider uppercase whitespace-nowrap font-display shadow-lg border border-navy/20">
                    FOUNDER PROFILE
                  </div>
                </div>
              </div>
            </div>

            {/* Right Col - Qualifications and Bios */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-gold font-bold tracking-widest text-xs uppercase block font-display">
                  FOUNDER & PRINCIPAL MENTOR
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-display">
                  Ashitkumar Raju Badge
                </h2>
                <p className="text-slate-300 font-medium text-sm">
                  15+ Years of HR & Recruitment Experience
                </p>
              </div>

              <div className="h-px bg-white/10"></div>

              {/* Educational Qualifications Card List */}
              <div className="space-y-3">
                <h4 className="text-gold font-bold text-xs uppercase tracking-widest font-display">
                  Educational Qualifications
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-start gap-2.5">
                    <GraduationCap size={18} className="text-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-slate-300">MBA</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Savitribai Phule Pune University</p>
                    </div>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-start gap-2.5">
                    <GraduationCap size={18} className="text-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-slate-300">B.Sc. in Hospitality</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Punjab Technical University</p>
                    </div>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-start gap-2.5">
                    <GraduationCap size={18} className="text-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-slate-300">Diploma in HR</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">AEC Business School, Singapore</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-slate-200 text-sm sm:text-base leading-relaxed">
                <p>
                  With 15+ years of experience in human resources and recruitment consulting, Ashitkumar Raju Badge has managed recruitment drives, developed corporate staffing structures, and coached thousands of applicants.
                </p>
                <p>
                  As an MBA professional and dedicated Career Mentor, he designed the Academy’s curriculum to deliver high-quality, practical training directly aligned with active corporate standards.
                </p>
              </div>

              {/* Icon Pills */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                <span className="bg-white/10 border border-white/15 px-3 py-1 rounded-full text-xs font-bold text-gold">15+ Years HR Experience</span>
                <span className="bg-white/10 border border-white/15 px-3 py-1 rounded-full text-xs font-bold text-gold">MBA HR</span>
                <span className="bg-white/10 border border-white/15 px-3 py-1 rounded-full text-xs font-bold text-gold">HR Professional</span>
                <span className="bg-white/10 border border-white/15 px-3 py-1 rounded-full text-xs font-bold text-gold">Career Mentor</span>
              </div>
            </div>
          </div>
        </div>

        {/* Vision & Mission split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Vision */}
          <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm hover:border-gold/30 transition-colors flex flex-col justify-center">
            <div className="flex gap-4 items-start">
              <div className="bg-navy p-3.5 rounded-2xl text-gold shrink-0">
                <Eye size={24} className="stroke-[2]" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-extrabold text-navy font-display">Our Vision</h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                  To develop highly confident, skilled, and employable individuals through immersive practical learning and expert career guidance, creating global leaders from local talents.
                </p>
              </div>
            </div>
          </div>

          {/* Mission */}
          <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm hover:border-gold/30 transition-colors flex flex-col justify-center">
            <div className="flex gap-4 items-start">
              <div className="bg-navy p-3.5 rounded-2xl text-gold shrink-0">
                <Compass size={24} className="stroke-[2]" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-extrabold text-navy font-display">Our Mission</h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                  Provide quality personality development training, professional communication skills, interview preparation, and real career placement support for students and active job seekers.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl font-extrabold text-navy font-display">
              Our Core Values
            </h2>
            <p className="text-slate-600 text-sm">
              The fundamental guidelines that drive our teaching style, student interactions, and placement commitments.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -4 }}
                  className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm hover:border-gold/40 transition-all group"
                >
                  <div className="bg-navy text-gold p-3 rounded-2xl w-12 h-12 flex items-center justify-center mb-4 transition-all group-hover:scale-105">
                    <IconComp size={22} className="stroke-[2.5]" />
                  </div>
                  <h3 className="text-lg font-bold text-navy mb-1.5 font-display">
                    {val.name}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                    {val.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
