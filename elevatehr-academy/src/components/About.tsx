import { Calendar, Compass, GraduationCap, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { ACADEMY_IMAGES } from '../assets/images';

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-slate-50 text-slate-800 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Element / Grid of Features */}
          <div id="about-visuals" className="lg:col-span-5 space-y-6 order-2 lg:order-1">
            <div className="relative group overflow-hidden rounded-3xl bg-navy p-6 sm:p-8 text-white shadow-xl border border-navy/20">
              <div className="absolute top-0 right-0 p-4 opacity-10 text-gold pointer-events-none">
                <Award size={120} className="stroke-[1]" />
              </div>
              
              {/* Founder Header with Large Image */}
              <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-6 mb-6 relative z-10">
                <div className="relative group/img max-w-full sm:max-w-xs w-full flex justify-center sm:justify-start">
                  <div className="absolute -inset-1 bg-gradient-to-tr from-gold to-white rounded-3xl blur opacity-30"></div>
                  <img
                    src={ACADEMY_IMAGES.trainerProfile}
                    alt="Ashitkumar Raju Badge - Founder, ElevateHR Academy"
                    referrerPolicy="no-referrer"
                    className="relative w-52 h-52 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-3xl object-cover object-top border-4 border-gold shadow-2xl shrink-0"
                  />
                  <div className="absolute -bottom-3 left-1/2 sm:left-6 -translate-x-1/2 sm:translate-x-0 bg-gold text-navy font-black px-4 py-1.5 rounded-full text-xs tracking-wider uppercase whitespace-nowrap font-display shadow-lg border border-navy/20">
                    FOUNDER PROFILE
                  </div>
                </div>

                <div className="mt-2 space-y-1.5">
                  <span className="text-gold font-bold tracking-wider uppercase text-xs font-display">DIRECTOR & LEAD MENTOR</span>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white font-display">Ashitkumar Raju Badge</h3>
                  <p className="text-amber-300 text-sm font-bold font-display">Founder & Corporate Trainer</p>
                  <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-sans pt-1">
                    15+ Years senior corporate experience in HR leadership, talent acquisition, executive coaching, and corporate readiness.
                  </p>
                </div>
              </div>

              <p className="text-slate-200 text-xs sm:text-sm leading-relaxed mb-6 font-sans border-t border-navy/30 pt-4">
                Our curriculum is designed, verified, and delivered directly by an HR veteran. We know exactly what top employers and HR panellists look for in candidates.
              </p>

              <div className="flex items-center gap-3 border-t border-navy/30 pt-4">
                <div className="bg-white/10 text-gold p-2.5 rounded-xl">
                  <Calendar size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-display">EXPERIENCE</h4>
                  <p className="text-sm font-bold text-white font-sans">15+ Years in Recruitment & HR Leadership</p>
                </div>
              </div>
            </div>

            {/* Accent Card */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow group hover:border-gold/30">
                <div className="text-navy mb-3 bg-navy/5 w-10 h-10 rounded-2xl flex items-center justify-center transition-colors group-hover:bg-navy group-hover:text-gold">
                  <Compass size={20} />
                </div>
                <h4 className="font-bold text-navy text-sm mb-1 font-display">Career Guidance</h4>
                <p className="text-slate-500 text-xs font-sans font-medium">1-on-1 personalized counselling to map your path.</p>
              </div>
              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow group hover:border-gold/30">
                <div className="text-navy mb-3 bg-navy/5 w-10 h-10 rounded-2xl flex items-center justify-center transition-colors group-hover:bg-navy group-hover:text-gold">
                  <GraduationCap size={20} />
                </div>
                <h4 className="font-bold text-navy text-sm mb-1 font-display">Confidence</h4>
                <p className="text-slate-500 text-xs font-sans font-medium">Step-by-step practical modules to conquer fear.</p>
              </div>
            </div>
          </div>

          {/* About Text Content */}
          <div id="about-text-content" className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div className="inline-block bg-navy/5 border border-navy/15 text-navy px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase font-display">
              ABOUT ELEVATEHR ACADEMY
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy leading-tight font-display">
              Why Choose ElevateHR Academy?
            </h2>
            
            <p className="text-lg text-slate-700 leading-relaxed font-medium font-sans">
              We help students, fresh graduates, and job seekers develop confidence, communication skills, and interview skills and connect them with career opportunities.
            </p>
            
            <div className="h-px bg-slate-200 my-6"></div>
            
            <div className="space-y-4 text-slate-600 text-sm leading-relaxed font-sans">
              <p>
                At ElevateHR Academy, we bridge the massive gap between academic learning and industry expectations. Our primary mission is to transform raw potential into corporate success. We understand that qualifications get you the interview, but personality and communication land you the job.
              </p>
              <p>
                Our specialized practical training approach focuses on real-world situations, peer mock sessions, public speech practices, and personalized grooming tips to ensure our students stand out from the crowd.
              </p>
            </div>

            {/* Quick list features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 font-sans">
              <div className="flex items-start gap-2.5">
                <span className="text-gold font-extrabold text-sm">✔</span>
                <span className="text-sm font-semibold text-slate-800">Founded by Senior HR Consultant</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-gold font-extrabold text-sm">✔</span>
                <span className="text-sm font-semibold text-slate-800">Interactive Mock Classrooms</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-gold font-extrabold text-sm">✔</span>
                <span className="text-sm font-semibold text-slate-800">Direct Industry Connections</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-gold font-extrabold text-sm">✔</span>
                <span className="text-sm font-semibold text-slate-800">Bhandara's Premier HR Institute</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
