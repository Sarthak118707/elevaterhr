import { Award, GraduationCap, Flame, Users2, Compass, Briefcase, Wallet, Heart } from 'lucide-react';
import { motion } from 'motion/react';

interface Reason {
  title: string;
  description: string;
  icon: any;
  badge: string;
}

export default function WhyChooseUs() {
  const reasons: Reason[] = [
    {
      title: 'Industry Experienced Trainer',
      description: 'Coaching guided directly by Ashitkumar Raju Badge, an MBA professional with 15+ years of real-world HR recruitment and staffing leadership.',
      icon: Award,
      badge: 'Expertise',
    },
    {
      title: 'Practical Sessions',
      description: 'Interactive public speaking masterclasses, active group discussions, and body language video review drills instead of dry academic lectures.',
      icon: GraduationCap,
      badge: 'Action-First',
    },
    {
      title: 'Mock Interviews',
      description: 'Continuous simulated stress tests, live HR question sessions, and detailed individual feedback assessment scorecards.',
      icon: Flame,
      badge: 'Readiness',
    },
    {
      title: 'Small Batch Size',
      description: 'Intentionally limited student intake per batch to maintain supreme interaction, clear communication, and comfortable pacing.',
      icon: Users2,
      badge: 'Focus',
    },
    {
      title: 'Career Guidance',
      description: 'One-on-one career counselling sessions, stream selection profiling, and detailed corporate path mapping for every single student.',
      icon: Compass,
      badge: 'Direction',
    },
    {
      title: 'Placement Support',
      description: 'Direct candidate profile endorsements, recruitment drive invitations, and placement assistance through our active corporate HR network.',
      icon: Briefcase,
      badge: 'Employment',
    },
    {
      title: 'Affordable Fees',
      description: 'Premium quality corporate executive training provided at highly reasonable, budget-friendly rates for Bhandara students and graduates.',
      icon: Wallet,
      badge: 'Value',
    },
    {
      title: 'Individual Attention',
      description: 'Focused personal mentoring to address specific communication roadblocks, English speaking hesitation, and confidence building.',
      icon: Heart,
      badge: 'Mentorship',
    },
  ];

  return (
    <section id="why-choose-us" className="py-16 sm:py-24 bg-slate-50 text-slate-800 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Layout: Section Heading Left, Grid Right on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Section Left Title Panel */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="inline-block bg-navy/5 border border-navy/15 text-navy px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase font-display">
              OUR VALUE
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy leading-tight font-display">
              Why ElevateHR Academy Stands Out
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans">
              We don't just teach English or cover general soft skills. We build robust corporate candidates who possess high-caliber interview competence and absolute professional confidence.
            </p>
            
            <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm hidden lg:block">
              <h4 className="font-bold text-navy mb-2 flex items-center gap-2 font-display">
                <span className="w-2.5 h-2.5 rounded-full bg-gold"></span>
                Enrollment Benefit
              </h4>
              <p className="text-slate-500 text-xs leading-relaxed font-sans font-medium">
                Unlock lifelong resume review updates and career advice consulting directly from senior recruiters upon course completion.
              </p>
            </div>
          </div>

          {/* Section Right Grid Panel */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6" id="reasons-grid">
            {reasons.map((item, index) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={index}
                  id={`reason-card-${index}`}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="bg-white border border-slate-200 hover:border-gold/45 p-6 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    {/* Header: Icon & Badge */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="bg-navy text-gold p-2.5 rounded-xl shadow-sm border border-navy/10">
                        <IconComp size={20} className="stroke-[2.5]" />
                      </div>
                      <span className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400 group-hover:text-gold transition-colors font-display">
                        {item.badge}
                      </span>
                    </div>

                    {/* Text content */}
                    <h3 className="text-base font-extrabold text-navy mb-2 tracking-tight font-display">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans font-medium">
                      {item.description}
                    </p>
                  </div>

                  {/* Subtle link arrow */}
                  <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-navy group-hover:text-gold opacity-60 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-2px] group-hover:translate-x-0 font-display">
                    <span>Active Module</span>
                    <span>→</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
