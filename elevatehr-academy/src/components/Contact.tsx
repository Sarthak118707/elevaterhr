import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, CheckCircle, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ContactPageProps {
  initialCourse?: string;
}

export default function ContactPage({ initialCourse = 'General Inquiry' }: ContactPageProps) {
  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    course: initialCourse,
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const courses = [
    'General Inquiry',
    'Personality Development',
    'Communication Skills',
    'Spoken English',
    'Interview Preparation',
    'Resume Building',
    'Soft Skills',
    'Mock Interviews',
    'Self-Study Library Seat Booking',
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const [whatsappLink, setWhatsappLink] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please provide your Name and Phone Number to submit the enquiry.");
      return;
    }
    
    setIsSubmitting(true);

    const formattedMessage = `*ELEVATEHR ACADEMY - ADMISSION ENQUIRY*
----------------------------------------
👤 *Name:* ${formData.name.trim()}
📞 *Phone:* ${formData.phone.trim()}
🎓 *Program:* ${formData.course}
💬 *Message:* ${formData.message.trim() || 'None'}
----------------------------------------
Hello ElevateHR Academy! I submitted an enquiry on your website. Please guide me with course details and batch timings.`;

    const targetUrl = `https://wa.me/917507116488?text=${encodeURIComponent(formattedMessage)}`;
    setWhatsappLink(targetUrl);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      window.open(targetUrl, '_blank');
    }, 600);
  };

  // WhatsApp link generators
  const getWhatsAppLink = (number: string) => {
    const message = encodeURIComponent(
      `Hello ElevateHR Academy! I visited your website and would like to seek information about: ${formData.course || 'Admissions'}.`
    );
    return `https://wa.me/91${number}?text=${message}`;
  };

  return (
    <div id="contact-page" className="py-12 sm:py-16 bg-slate-50 text-slate-800 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Title Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-block bg-navy/5 border border-navy/15 text-navy px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase font-display">
            GET IN TOUCH
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-navy font-display">
            Contact & Enquiries
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
            Ready to elevate your confidence and corporate skills? Visit our campus at Bhandara, call our helpline, or send a direct admission enquiry.
          </p>
        </div>

        {/* Contact Info Grid + Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left: Contact Info Blocks */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            
            {/* Main Phone card (Dual numbers) */}
            <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl shadow-sm hover:border-gold/30 transition-all space-y-5">
              <div className="flex items-center gap-3">
                <div className="bg-navy text-gold p-3 rounded-2xl">
                  <Phone size={22} className="stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-navy font-display">Admission Helpline</h3>
                  <p className="text-xs text-slate-500 font-medium">Click to call or chat on WhatsApp</p>
                </div>
              </div>
              
              <div className="space-y-4 pt-2">
                {/* Number 1 */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 border border-slate-100 p-4 rounded-2xl">
                  <div>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider font-display">Ashitkumar R. Badge</p>
                    <a href="tel:7507116488" className="text-base sm:text-lg font-black text-navy hover:text-gold transition-colors block mt-0.5">
                      +91 75071 16488
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href="tel:7507116488"
                      className="bg-navy hover:bg-navy/90 text-gold hover:text-white px-3 py-2 rounded-xl text-xs font-bold font-display tracking-wide flex items-center gap-1 transition-all"
                    >
                      Call Now
                    </a>
                    <a
                      href={getWhatsAppLink('7507116488')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#25D366] hover:bg-[#25D366]/90 text-white p-2 rounded-xl transition-all"
                      title="Enquire on WhatsApp"
                    >
                      <MessageSquare size={16} />
                    </a>
                  </div>
                </div>

                {/* Number 2 */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 border border-slate-100 p-4 rounded-2xl">
                  <div>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider font-display">Counseling & Admissions</p>
                    <a href="tel:7889776896" className="text-base sm:text-lg font-black text-navy hover:text-gold transition-colors block mt-0.5">
                      +91 78897 76896
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href="tel:7889776896"
                      className="bg-navy hover:bg-navy/90 text-gold hover:text-white px-3 py-2 rounded-xl text-xs font-bold font-display tracking-wide flex items-center gap-1 transition-all"
                    >
                      Call Now
                    </a>
                    <a
                      href={getWhatsAppLink('7889776896')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#25D366] hover:bg-[#25D366]/90 text-white p-2 rounded-xl transition-all"
                      title="Enquire on WhatsApp"
                    >
                      <MessageSquare size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Email Address & Hours card */}
            <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl shadow-sm hover:border-gold/30 transition-all space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-navy text-gold p-3 rounded-2xl shrink-0">
                  <Mail size={22} />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest font-display">EMAIL INBOX</h4>
                  <a href="mailto:elevatehracademy@gmail.com" className="text-navy hover:text-gold font-extrabold text-sm sm:text-base mt-1 block break-all">
                    elevatehracademy@gmail.com
                  </a>
                  <p className="text-slate-500 text-xs mt-0.5">Checked continuously for support & resumes</p>
                </div>
              </div>

              <div className="h-px bg-slate-100"></div>

              <div className="flex items-start gap-4">
                <div className="bg-navy text-gold p-3 rounded-2xl shrink-0">
                  <Clock size={22} />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest font-display">TIMINGS & SHIFTS</h4>
                  <p className="text-navy font-bold text-xs sm:text-sm mt-1">
                    📖 Self-Study Library: <span className="text-gold font-extrabold">7:00 AM - 10:00 PM</span> (Daily)
                  </p>
                  <p className="text-navy font-bold text-xs sm:text-sm mt-0.5">
                    🎓 Corporate Batches: <span className="text-gold font-extrabold">9:00 AM - 7:00 PM</span> (Mon - Sat)
                  </p>
                </div>
              </div>
            </div>

            {/* Location Address Card */}
            <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl shadow-sm hover:border-gold/30 transition-all flex gap-4 items-start">
              <div className="bg-navy text-gold p-3 rounded-2xl shrink-0">
                <MapPin size={22} />
              </div>
              <div>
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest font-display">CAMPUS LOCATION</h4>
                <p className="text-navy font-black text-sm sm:text-base mt-1">Vaishali Nagar, Bhandara</p>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mt-0.5">
                  Vaishali Nagar, Khat Road near Down Town Cafe, Bhandara, Maharashtra - 441904.
                </p>
              </div>
            </div>

          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm relative overflow-hidden flex flex-col justify-between hover:border-gold/30 transition-colors">
            
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <h2 className="text-2xl font-extrabold text-navy font-display pb-2 border-b border-slate-100 flex items-center gap-2">
                      <span className="w-2.5 h-6 bg-gold rounded-full"></span>
                      Quick Enrolment Inquiry
                    </h2>
                    
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-medium">
                      Fill out this form, and our career mentor will review your details and contact you via call or WhatsApp.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 font-display">Your Name *</label>
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="e.g. Rahul Sharma"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-navy text-slate-800 text-sm p-3.5 rounded-xl outline-none transition-all font-semibold"
                        />
                      </div>

                      {/* Phone input */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 font-display">Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          placeholder="e.g. 7507116488"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-navy text-slate-800 text-sm p-3.5 rounded-xl outline-none transition-all font-mono font-semibold"
                        />
                      </div>
                    </div>

                    {/* Program dropdown selection */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-500 font-display">Program of Interest</label>
                      <select
                        name="course"
                        value={formData.course}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-navy text-slate-800 text-sm p-3.5 rounded-xl outline-none transition-all font-semibold"
                      >
                        {courses.map((item, idx) => (
                          <option key={idx} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message Area */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-500 font-display">Special Message / Requirements</label>
                      <textarea
                        name="message"
                        rows={3}
                        placeholder="State any career hurdles, qualification, or special shifts needed..."
                        value={formData.message}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-navy text-slate-800 text-sm p-3.5 rounded-xl outline-none transition-all font-semibold resize-none"
                      ></textarea>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-navy hover:bg-navy/95 text-white hover:text-gold font-extrabold py-4 rounded-xl text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4.5 w-4.5 border-2 border-white border-t-transparent"></div>
                          <span>Sending Details...</span>
                        </>
                      ) : (
                        <>
                          <Send size={15} className="text-gold" />
                          <span>Submit Admission Enquiry</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-center py-12 flex flex-col items-center justify-center h-full"
                >
                  <div className="bg-emerald-500 text-white p-4.5 rounded-full shadow-lg">
                    <CheckCircle size={44} className="stroke-[2.5]" />
                  </div>
                  <div className="space-y-2.5 max-w-md mx-auto">
                    <h3 className="text-2xl font-black text-navy font-display">Enquiry Submitted!</h3>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                      Your enquiry details have been prepared for WhatsApp (+91 75071 16488). If WhatsApp didn't open automatically, click the button below.
                    </p>
                  </div>
                  
                  {whatsappLink && (
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#25D366] hover:bg-[#25D366]/90 text-white font-extrabold px-6 py-3.5 rounded-xl text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md w-full max-w-sm"
                    >
                      <MessageSquare size={18} />
                      <span>Send via WhatsApp (+91 75071 16488)</span>
                    </a>
                  )}

                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        name: '',
                        phone: '',
                        course: 'General Inquiry',
                        message: '',
                      });
                    }}
                    className="bg-navy text-white hover:text-gold px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider font-display transition-colors shadow"
                  >
                    Submit Another Enquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

        {/* Google Maps Location Area (Full Width) */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl font-extrabold text-navy font-display">Interactive Campus Map</h2>
            <p className="text-slate-600 text-sm leading-relaxed font-medium">
              We are located at a highly premium study-centric area on Khat Road. Easily navigable.
            </p>
          </div>

          <div className="bg-white p-3.5 rounded-3xl border border-slate-200 shadow-sm overflow-hidden h-96 relative">
            <iframe
              id="contact-page-maps-embed"
              src="https://maps.google.com/maps?q=21.174108505249023,79.6451187133789&z=17&output=embed"
              title="ElevateHR Academy Campus Map Location"
              className="w-full h-full rounded-2xl border-0 absolute inset-0 p-3.5"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer"
            ></iframe>
          </div>
        </div>

      </div>
    </div>
  );
}
