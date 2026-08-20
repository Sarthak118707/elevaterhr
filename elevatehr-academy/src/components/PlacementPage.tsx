import { Briefcase, FileText, Compass, Users, GraduationCap, Building, Star, CheckCircle, ArrowRight, MessageSquareCode } from 'lucide-react';
import { motion } from 'motion/react';

interface Service {
  title: string;
  desc: string;
  icon: any;
}

interface PlacementPageProps {
  onEnquire: () => void;
}

export default function PlacementPage({ onEnquire }: PlacementPageProps) {
  const placementServices: Service[] = [
    {
      title: 'Career Counselling',
      desc: 'Personalized 1-on-1 assessment sessions to evaluate your strengths, interests, and map out appropriate corporate profiles.',
      icon: Compass,
    },
    {
      title: 'Resume Review',
      desc: 'Comprehensive review and optimization to format your resume to passing corporate Applicant Tracking System (ATS) thresholds.',
      icon: FileText,
    },
    {
      title: 'Interview Preparation',
      desc: 'Advanced coaching on answering situational, behavioral, and technical questions confidently without general speech hesitation.',
      icon: GraduationCap,
    },
    {
      title: 'Mock Interviews',
      desc: 'Stress-test simulation interviews conducted by actual HR recruitment professionals with deep review assessment feedback reports.',
      icon: Users,
    },
    {
      title: 'Placement Assistance',
      desc: 'Exclusive access to our local and national network of recruiters and corporate partners in Maharashtra and beyond.',
      icon: Briefcase,
    },
    {
      title: 'Employer Connect',
      desc: 'Direct interaction channels, pre-placement talks, and candidate recommendations forwarded straight to hiring executives.',
      icon: Building,
    },
    {
      title: 'Campus Recruitment',
      desc: 'Dedicated interview recruitment drives conducted on campus by top agencies, offering fast-track candidate shortlisting.',
      icon: Star,
    },
  ];

  const steps = [
    { title: 'Registration', desc: 'Secure your enrolment slot and log your background profile details.' },
    { title: 'Profile Evaluation', desc: 'Personalized evaluation of your skills, qualifications, and core goals.' },
    { title: 'Resume Preparation', desc: 'Drafting your highly impressive ATS-optimized professional resume.' },
    { title: 'Interview Training', desc: 'Rigorous training covering mock questions, body language, and speech drills.' },
    { title: 'Company Interview', desc: 'Scheduling and executing interviews directly with our corporate partners.' },
    { title: 'Placement Support', desc: 'Sustained placement assistance, offer letter reviews, and ongoing career guidance.' },
  ];

  return (
    <div id="placement-page" className="py-12 sm:py-16 bg-slate-50 text-slate-800 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-block bg-navy/5 border border-navy/15 text-navy px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase font-display">
            PLACEMENT SYSTEMS
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-navy font-display">
            Corporate Placement Services
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Themed with the professional rigor of a Corporate HR Office. We bridge the massive gap between raw candidate potential and actual recruitment desks.
          </p>
        </div>

        {/* Corporate Trust Badge Highlight Banner */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 lg:p-10 shadow-sm relative overflow-hidden flex flex-col md:flex-row items-center gap-8 hover:border-gold/30 transition-all">
          <div className="bg-navy p-5 rounded-2xl text-gold shadow-md shrink-0">
            <Building size={36} className="stroke-[2]" />
          </div>
          <div className="space-y-2 text-center md:text-left flex-1">
            <span className="text-gold font-bold text-xs uppercase tracking-widest font-display">Recruiter Direct Network</span>
            <h3 className="text-2xl font-extrabold text-navy font-display leading-tight">
              Guided by Active HR Professionals
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed max-w-3xl">
              We know exactly how hiring recruiters look at candidates, which keywords trigger interest, and how to carry out interviews because we are the experts who do it for corporate organizations daily.
            </p>
          </div>
          <button
            onClick={onEnquire}
            className="bg-gold hover:bg-gold/90 text-navy font-black px-6 py-4 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md shrink-0 font-display whitespace-nowrap"
          >
            Register for Placements
          </button>
        </div>

        {/* Placement Services Grid */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl font-extrabold text-navy font-display">Our Core Service Modules</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Every single component is configured to elevate your selection probabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {placementServices.map((srv, idx) => {
              const IconComp = srv.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm hover:border-gold/45 transition-all flex gap-4 items-start group"
                >
                  <div className="bg-slate-100 text-navy group-hover:bg-navy group-hover:text-gold p-3 rounded-2xl shrink-0 transition-colors">
                    <IconComp size={22} className="stroke-[2.5]" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-extrabold text-navy group-hover:text-gold transition-colors font-display">
                      {srv.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      {srv.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Placement Process Flow */}
        <div className="bg-navy text-white rounded-3xl p-8 lg:p-12 shadow-xl border border-navy/25 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 text-gold pointer-events-none">
            <Briefcase size={220} className="stroke-[1]" />
          </div>

          <div className="space-y-12 relative z-10">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-gold font-bold text-xs uppercase tracking-widest font-display">CANDIDATE WORKFLOW</span>
              <h2 className="text-3xl font-extrabold tracking-tight text-white font-display">
                Our Structured Placement Process
              </h2>
              <p className="text-slate-300 text-sm">
                How we guide our candidates seamlessly from the initial enquiry up to corporate employment.
              </p>
            </div>

            {/* Stepper Timeline Diagram */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 border border-white/10 p-6 rounded-2xl relative flex flex-col justify-between hover:bg-white/10 transition-colors"
                >
                  {/* Step counter badge */}
                  <div className="absolute top-4 right-4 bg-gold text-navy text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center font-display">
                    0{idx + 1}
                  </div>

                  <div className="space-y-2 pr-6">
                    <h4 className="text-gold font-extrabold text-base tracking-tight font-display">
                      {step.title}
                    </h4>
                    <p className="text-slate-300 text-xs leading-relaxed font-sans">
                      {step.desc}
                    </p>
                  </div>

                  {/* Connect arrow logic */}
                  {idx < steps.length - 1 && (
                    <div className="mt-4 flex items-center gap-1.5 text-gold text-[10px] font-bold uppercase tracking-wider font-display">
                      <span>Next Phase</span>
                      <ArrowRight size={12} className="stroke-[2.5]" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Call to action inside flow */}
            <div className="text-center pt-4">
              <button
                onClick={onEnquire}
                className="inline-flex items-center gap-2.5 bg-gold hover:bg-gold/90 text-navy font-black px-8 py-4 rounded-xl text-xs uppercase tracking-widest transition-all shadow-md font-display cursor-pointer"
              >
                <MessageSquareCode size={16} />
                <span>Begin Placement Support Journey</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
