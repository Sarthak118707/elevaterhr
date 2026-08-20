import { Check, ShieldCheck, Clock, Shield, Sparkles, MapPin, Phone, MessageSquareCode } from 'lucide-react';
import { motion } from 'motion/react';

// Import centralized image configuration
import { ACADEMY_IMAGES } from '../assets/images';

interface Plan {
  title: string;
  price: string;
  duration: string;
  features: string[];
  badge?: string;
}

interface LibraryPageProps {
  onEnquire: () => void;
}

export default function LibraryPage({ onEnquire }: LibraryPageProps) {
  const facilities = [
    { title: 'Comfortable Seating', desc: 'Individually partitioned high-comfort wooden reading desks with ergonomic cushioned chairs.' },
    { title: 'Peaceful Environment', desc: 'Strict zero-noise zone designed for absolute study focus and zero distraction.' },
    { title: 'High-Speed Wi-Fi', desc: 'Unlimited high-speed internet access to download books and stream video classes.' },
    { title: 'Power Backup', desc: 'Continuous online power backup facilities to ensure uninterrupted light and charging slots.' },
    { title: 'CCTV Surveillance', desc: '24/7 security monitoring cameras inside and around the premises for complete safety.' },
    { title: 'Purified Drinking Water', desc: 'Constant supply of chilled, purified mineral drinking water (RO system).' },
    { title: 'Air Cooling', desc: 'Optimized cooling and clean air ventilation setup for comfortable summer study sessions.' },
    { title: 'Separate Reading Area', desc: 'Specialized areas to check newspapers, consult magazines, or take quick breaks.' },
  ];

  const plans: Plan[] = [
    {
      title: 'Daily Pass',
      price: '₹50',
      duration: 'Per Day Access',
      features: [
        'Single Day Partition Desk',
        'High-Speed Wi-Fi Access',
        'Power Charging Slot',
        'Chilled Drinking Water',
        'Access: 7:00 AM - 10:00 PM',
      ],
    },
    {
      title: 'Monthly Subscription',
      price: '₹800',
      duration: 'Per Month Access',
      features: [
        'Dedicated Partition Desk Assigned',
        'Unlimited High-Speed Wi-Fi',
        'CCTV Secured Premises',
        'Continuous Power Charging Slots',
        'Full air cooled comfort',
        'Flexible Shift Scheduling',
      ],
      badge: 'Most Popular',
    },
    {
      title: 'Quarterly Package',
      price: '₹2,200',
      duration: 'For 3 Months',
      features: [
        'Dedicated Permanent Partition Desk',
        'Unlimited High-Speed Wi-Fi',
        'Full Power Backup & Chilled Water',
        'Save ₹200 on Monthly Rates',
        'Flexible Shifts (Full/Half Day)',
        'Free Career Advisory counselling',
      ],
    },
  ];

  return (
    <div id="library-page" className="py-12 sm:py-16 bg-slate-50 text-slate-800 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-block bg-navy/5 border border-navy/15 text-navy px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase font-display">
            ABHYASHIKA STUDY SUITE
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-navy font-display">
            Premium Self-Study Library
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            A premium, serene study environment designed for students, civil service aspirants, banking candidates, and professional developers.
          </p>
        </div>

        {/* Split Section: About Library & Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left image block */}
          <div className="lg:col-span-5 relative">
            <div className="relative group max-w-md mx-auto">
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-gold to-navy rounded-3xl blur opacity-20"></div>
              <div className="relative bg-white p-3 rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
                <img
                  src={ACADEMY_IMAGES.studyLibrary}
                  alt="ElevateHR Academy Self-Study Study Library (Abhyashika)"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover rounded-2xl"
                />
                
                {/* Float tag */}
                <div className="absolute bottom-6 right-6 bg-navy text-gold font-extrabold px-4.5 py-2 rounded-full text-xs shadow-md uppercase tracking-wider flex items-center gap-1.5 font-display">
                  <Clock size={14} className="stroke-[3]" />
                  <span>7:00 AM - 10:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Text Block */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy font-display leading-tight">
              A Quiet Place for Massive Academic & Placement Progress
            </h2>
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                Concentrating on dense topics or preparing for national-level competitive exams requires zero-noise isolation and highly comfortable infrastructure. ElevateHR Academy’s **Abhyashika Room** provides Bhandara’s finest, cleanest self-study seating.
              </p>
              <p>
                Our premium workspace is equipped with spacious wooden partition cabins, plush seating to prevent back pain, lightning-fast fiber internet connections, clean air, and round-the-clock backup power to make your studying flawless.
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center gap-3.5 shadow-sm max-w-lg">
              <span className="text-2xl shrink-0">📍</span>
              <div className="text-xs sm:text-sm">
                <h4 className="font-bold text-navy font-display">Location & Accessibility</h4>
                <p className="text-slate-500 font-medium mt-0.5">Khat Road Campus, Bhandara. Open daily.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Facilities Section */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl font-extrabold text-navy font-display">World-Class Study Facilities</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Carefully engineered amenities to guarantee comfortable and successful focus sessions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((fac, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm hover:border-gold/30 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 bg-navy/5 text-navy rounded-2xl flex items-center justify-center font-bold text-lg font-display">
                    {idx + 1}
                  </div>
                  <h4 className="font-extrabold text-navy text-sm sm:text-base tracking-tight font-display">
                    {fac.title}
                  </h4>
                  <p className="text-slate-500 text-xs leading-relaxed font-sans font-medium">
                    {fac.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Membership Plans pricing section */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl font-extrabold text-navy font-display">Affordable Membership Plans</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              No hidden charges. Fully inclusive premium pricing structured for local college students and job seekers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className={`bg-white border rounded-3xl p-8 flex flex-col justify-between shadow-sm relative overflow-hidden ${
                  plan.badge ? 'border-gold ring-1 ring-gold shadow-md' : 'border-slate-200'
                }`}
              >
                {plan.badge && (
                  <span className="absolute top-4 right-[-32px] bg-gold text-navy text-[9px] font-black uppercase tracking-widest px-10 py-1.5 rotate-45 font-display">
                    {plan.badge}
                  </span>
                )}

                <div className="space-y-6">
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-navy font-display">{plan.title}</h3>
                    <div className="flex items-baseline gap-1 pt-2">
                      <span className="text-3xl sm:text-4xl font-extrabold text-navy font-display">{plan.price}</span>
                      <span className="text-xs text-slate-400 font-bold">/ {plan.duration}</span>
                    </div>
                  </div>

                  <div className="h-px bg-slate-100"></div>

                  <ul className="space-y-3 text-xs sm:text-sm text-slate-600 font-sans font-medium">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <Check size={16} className="text-gold shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={onEnquire}
                  className="w-full bg-navy hover:bg-navy/95 text-white hover:text-gold font-extrabold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all mt-8 font-display cursor-pointer shadow-sm"
                >
                  Book Seat Cabin
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Library Rules & Guidelines Block (Fulfilling explicit user request) */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm hover:border-gold/30 transition-all">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-gold text-navy p-2 rounded-xl">
                <ShieldCheck size={20} className="stroke-[3]" />
              </div>
              <h3 className="text-2xl font-extrabold text-navy font-display">
                Abhyashika Rules & Code of Conduct
              </h3>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              To ensure a quiet, peaceful, and highly productive workspace for everyone, all members must strictly adhere to the following academy guidelines:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex gap-3 items-start">
                <span className="text-rose-500 font-bold text-sm shrink-0">🤫</span>
                <div className="text-xs sm:text-sm">
                  <h5 className="font-extrabold text-navy font-display">Maintain Perfect Silence</h5>
                  <p className="text-slate-500 text-xs mt-0.5">Strict zero-noise policy inside the reading room cabin zone.</p>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex gap-3 items-start">
                <span className="text-rose-500 font-bold text-sm shrink-0">📴</span>
                <div className="text-xs sm:text-sm">
                  <h5 className="font-extrabold text-navy font-display">Silent Mobile Protocols</h5>
                  <p className="text-slate-500 text-xs mt-0.5">Mobile phones must be set to absolute silent or vibration mode at all times.</p>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex gap-3 items-start">
                <span className="text-rose-500 font-bold text-sm shrink-0">☕</span>
                <div className="text-xs sm:text-sm">
                  <h5 className="font-extrabold text-navy font-display">No Inside Food/Drinks</h5>
                  <p className="text-slate-500 text-xs mt-0.5">Only drinking water is permitted inside the cabin. Take food breaks on the terrace.</p>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex gap-3 items-start">
                <span className="text-rose-500 font-bold text-sm shrink-0">🧹</span>
                <div className="text-xs sm:text-sm">
                  <h5 className="font-extrabold text-navy font-display">Desk Cleanliness</h5>
                  <p className="text-slate-500 text-xs mt-0.5">Keep your assigned individual partition cabin clean and free of scattered materials.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Gallery / Space Showcase inside Library page */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm hover:border-gold/30 transition-all">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="text-gold font-bold text-xs uppercase tracking-widest font-display">BREAKOUT SPACE</span>
              <h3 className="text-2xl font-extrabold text-navy font-display leading-tight">
                Includes Access to our Beautiful Open Terrace Area
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Need a breather from continuous research or exams? Library members get complete access to the Academy’s gorgeous open terrace. It is the perfect refreshing breakout spot to relax, grab a water, or do quick team interactions at golden hour.
              </p>
              <div className="pt-2">
                <button
                  onClick={onEnquire}
                  className="inline-flex items-center gap-2 bg-gold hover:bg-gold/90 text-navy font-extrabold px-6 py-3.5 rounded-xl text-xs uppercase tracking-widest transition-all shadow font-display cursor-pointer"
                >
                  <MessageSquareCode size={14} />
                  <span>Enquire for Library Space</span>
                </button>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md">
              <img
                src={ACADEMY_IMAGES.terraceSeminar}
                alt="Academy Open-Air Terrace Breakout Area"
                referrerPolicy="no-referrer"
                className="w-full aspect-video object-cover hover:scale-103 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
