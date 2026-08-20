import { UserCheck, MessageSquare, GraduationCap, FileText, Megaphone, Compass, Briefcase, BookOpen, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface ServicesProps {
  onEnquireClick?: (courseName?: string) => void;
}

export default function Services({ onEnquireClick }: ServicesProps) {
  const servicesList = [
    {
      title: 'Personality Development',
      description: 'Unlock your high-performance capability, master posture, eliminate anxiety, and command presence.',
      icon: UserCheck,
      bullets: ['Confidence Building', 'Body Language Mastery', 'Executive Grooming', 'Leadership Attitude'],
    },
    {
      title: 'Communication Skills',
      description: 'Acquire polished speech mechanics, rich grammar skills, and confident social conversational skills.',
      icon: MessageSquare,
      bullets: ['Spoken English Fluency', 'Professional Vocabulary', 'Active Listening Drills', 'Corporate Email Writing'],
    },
    {
      title: 'Interview Preparation',
      description: 'Master technical questions, behavioral interview frameworks, and simulate structured corporate mock panels.',
      icon: GraduationCap,
      bullets: ['HR Interview Answers', 'Group Discussion Practice', 'Stress-Test Simulation', 'Detailed Feedback Reports'],
    },
    {
      title: 'Resume Building',
      description: 'Design ATS-friendly, clean layouts that bypass sorting filters to highlight your real strengths.',
      icon: FileText,
      bullets: ['Professional Formatting', 'ATS Keyword Targeting', 'LinkedIn Profile Tuning', 'High-Impact Action Words'],
    },
    {
      title: 'Public Speaking',
      description: 'Conquer stage fear and learn to present material articulately with vocal dynamics to any audience size.',
      icon: Megaphone,
      bullets: ['Stage Confidence Drills', 'Voice Modulation Training', 'Impromptu Speech Drills', 'Audience Engagement Tactics'],
    },
    {
      title: 'Career Guidance',
      description: 'Identify high-potential career pathways, industry sectors, and receive 1-on-1 counseling advice.',
      icon: Compass,
      bullets: ['Stream Profiling Diagnostics', 'Skill-Gap Assessments', 'Placement Goal Setting', 'Continuous Professional Mentoring'],
    },
    {
      title: 'Job Placement Assistance',
      description: 'Direct access to regional hiring networks, recruitment drives, and professional HR connections.',
      icon: Briefcase,
      bullets: ['Recruitment Drive Invites', 'Direct Interview Scheduling', 'Off-Campus Opportunities', 'Ongoing Employer Placement'],
    },
    {
      title: 'Self Study Library',
      description: 'Quiet, premium abhyashika cabins with secure facilities, high-speed Wi-Fi, and continuous backup power.',
      icon: BookOpen,
      bullets: ['Comfortable Seating Desk', 'Power Outlets & Backup', 'Zero Distraction Atmosphere', 'RO Water & CCTV Secure'],
    },
  ];

  return (
    <section id="services" className="py-16 sm:py-24 bg-white text-slate-800 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-block bg-navy/5 border border-navy/15 text-navy px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase font-display">
            OUR OFFERINGS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-navy font-display">
            Our Premium Academy Services
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans">
            From essential personality refinement to job-ready mock evaluations and quiet study abhyashikas, we provide end-to-end guidance to boost your professional success.
          </p>
        </div>

        {/* 8-Card Grid Layout */}
        <div id="services-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesList.map((service, idx) => {
            const IconComp = service.icon;
            return (
              <motion.div
                key={idx}
                id={`service-card-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
                className="bg-slate-50 border border-slate-200/60 p-6 rounded-3xl hover:bg-white hover:border-gold/45 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Icon Block */}
                  <div className="bg-navy text-gold p-3 rounded-2xl w-12 h-12 flex items-center justify-center mb-5 transition-all group-hover:scale-105">
                    <IconComp size={22} className="stroke-[2.5]" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-extrabold text-navy mb-2.5 tracking-tight font-display">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5 font-sans font-medium">
                    {service.description}
                  </p>
                </div>

                {/* Bullets List */}
                <div className="space-y-4 mt-2">
                  <div className="h-px bg-slate-200/50"></div>
                  <ul className="space-y-2">
                    {service.bullets.map((bullet, bulletIdx) => (
                      <li key={bulletIdx} className="flex items-start gap-2 text-[11px] sm:text-xs text-slate-700 font-semibold font-sans">
                        <Check size={12} className="text-gold shrink-0 mt-0.5 stroke-[3.5]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {/* Direct enquiry triggers */}
                  <button
                    onClick={() => onEnquireClick?.(service.title)}
                    className="w-full text-center text-[10px] font-black uppercase tracking-wider text-navy hover:text-gold pt-2 cursor-pointer font-display"
                  >
                    Enquire Now →
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic CTA Note */}
        <div className="mt-16 text-center">
          <p className="text-slate-500 text-xs sm:text-sm font-semibold font-sans">
            Interested in booking a free expert consultation session?{' '}
            <button 
              onClick={() => onEnquireClick?.('Free Consultation')} 
              className="text-navy hover:text-gold hover:underline font-bold transition-all cursor-pointer font-display"
            >
              Request Free Career Counselling
            </button>{' '}
            or call us directly.
          </p>
        </div>

      </div>
    </section>
  );
}
