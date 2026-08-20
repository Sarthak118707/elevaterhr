import { useState, useEffect, FormEvent } from 'react';
import { User, Phone, Mail, ClipboardList, CheckCircle, Send, Eye, EyeOff, AlertCircle, MessageSquareCode, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { EnquirySubmission } from '../types';

interface EnquiryFormProps {
  preselectedCourse?: string;
  onSuccess?: () => void;
}

export default function EnquiryForm({ preselectedCourse, onSuccess }: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('Personality Development');
  const [message, setMessage] = useState('');
  
  const [submissions, setSubmissions] = useState<EnquirySubmission[]>([]);
  const [showSubmissions, setShowSubmissions] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [latestSubmission, setLatestSubmission] = useState<EnquirySubmission | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Handle pre-selected course from course/library cards
  useEffect(() => {
    if (preselectedCourse) {
      setCourse(preselectedCourse);
    }
  }, [preselectedCourse]);

  // Load submissions from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('elevatehr_enquiries');
    if (stored) {
      try {
        setSubmissions(JSON.parse(stored));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Format WhatsApp Link
  const getWhatsAppUrl = (submission: EnquirySubmission) => {
    const formattedText = `*ELEVATEHR ACADEMY - ADMISSION ENQUIRY*
----------------------------------------
👤 *Name:* ${submission.name}
📞 *Mobile:* ${submission.mobile}
📧 *Email:* ${submission.email}
🎓 *Course Interested:* ${submission.course}
💬 *Message:* ${submission.message || 'None'}
📅 *Submitted On:* ${submission.submittedAt}
----------------------------------------
Hello ElevateHR Academy! I submitted an enquiry on your website. Please guide me with course details and batch timings!`;

    return `https://wa.me/917507116488?text=${encodeURIComponent(formattedText)}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Field Validations
    if (!name.trim()) {
      setErrorMsg('Please enter your name');
      return;
    }
    if (!/^\d{10}$/.test(mobile.trim())) {
      setErrorMsg('Please enter a valid 10-digit mobile number');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address');
      return;
    }

    const newSubmission: EnquirySubmission = {
      id: Date.now().toString(),
      name: name.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      course: course,
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const updated = [newSubmission, ...submissions];
    setSubmissions(updated);
    localStorage.setItem('elevatehr_enquiries', JSON.stringify(updated));
    setLatestSubmission(newSubmission);

    // Auto-open WhatsApp with pre-filled properly formatted text
    const whatsappUrl = getWhatsAppUrl(newSubmission);
    window.open(whatsappUrl, '_blank');

    // Reset Form
    setName('');
    setMobile('');
    setEmail('');
    setMessage('');
    // Keep course pre-selection simple

    // Trigger Success Modal & Callback
    setShowSuccessModal(true);
    onSuccess?.();
  };

  const handleDeleteEnquiry = (id: string) => {
    const updated = submissions.filter(item => item.id !== id);
    setSubmissions(updated);
    localStorage.setItem('elevatehr_enquiries', JSON.stringify(updated));
  };

  return (
    <section id="enquiry" className="py-12 sm:py-16 bg-white text-slate-800 scroll-mt-24 relative overflow-hidden font-sans">
      {/* Background graphic accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-navy/5 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Column - Promotional Trust builder */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <span className="inline-block bg-navy/5 border border-navy/15 text-navy px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase font-display">
                ENROLL NOW
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy leading-tight font-display">
                Admission Enquiry
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                Take your first steps toward absolute corporate readiness and confidence. Fill out the application form to secure your slot.
              </p>
              
              <div className="h-px bg-slate-200"></div>

              <div className="space-y-4 text-sm text-slate-600 font-medium">
                <p>
                  Our batches are structured with strict student limits to ensure personalized, one-on-one reviews and interactive mock session participation for every single student.
                </p>
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-3xl flex items-start gap-3 hover:border-gold/30 transition-colors">
                  <span className="text-navy font-extrabold text-lg mt-0.5">💡</span>
                  <div className="space-y-1">
                    <h4 className="font-bold text-navy font-display">Immediate Batch Openings</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      We offer flexible schedules (morning/evening) for college students, final-year aspirants, and active job seekers.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Helpline quick-reach footer - Styled in Corporate Navy Blue background */}
            <div className="bg-navy text-white p-6 rounded-3xl flex items-center justify-between shadow-md border border-navy/20 font-display">
              <div>
                <h4 className="text-xs font-bold text-gold uppercase tracking-widest">DIRECT HELPLINE</h4>
                <p className="text-lg font-extrabold text-white mt-1">7507116488</p>
              </div>
              <a
                href="tel:7507116488"
                className="bg-gold hover:bg-gold/95 text-navy px-5 py-2.5 rounded-xl text-xs font-extrabold tracking-wide uppercase transition-all shadow-sm"
              >
                Call Support
              </a>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm flex flex-col justify-between hover:border-gold/20 transition-all">
            <form onSubmit={handleSubmit} className="space-y-5">
              <h3 className="text-xl font-bold text-navy tracking-tight font-display">Admission Enquiry Form</h3>
              
              {errorMsg && (
                <div className="bg-rose-50 border border-rose-200 text-rose-600 p-3.5 rounded-xl text-xs font-semibold flex items-center gap-2">
                  <AlertCircle size={16} />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Name */}
              <div>
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5 font-display">
                  <User size={14} className="text-gold" />
                  <span>Full Name</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full bg-slate-50 text-slate-950 border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all font-medium"
                />
              </div>

              {/* Mobile Number */}
              <div>
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5 font-display">
                  <Phone size={14} className="text-gold" />
                  <span>Mobile Number</span>
                </label>
                <input
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="Enter 10-digit mobile number"
                  className="w-full bg-slate-50 text-slate-950 border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all font-medium"
                />
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5 font-display">
                  <Mail size={14} className="text-gold" />
                  <span>Email Address</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-slate-50 text-slate-950 border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all font-medium"
                />
              </div>

              {/* Interested Course */}
              <div>
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5 font-display">
                  <ClipboardList size={14} className="text-gold" />
                  <span>Course Interested</span>
                </label>
                <select
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  className="w-full bg-slate-50 text-slate-950 border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all cursor-pointer font-medium"
                >
                  <option value="Personality Development">🎯 Personality Development</option>
                  <option value="Communication Skills">💬 Communication Skills</option>
                  <option value="Interview Preparation">🔥 Interview Preparation</option>
                  <option value="Resume Building">📄 Resume Building & Guidance</option>
                  <option value="Public Speaking">📢 Public Speaking Masterclass</option>
                  <option value="Placement Services">💼 Job Placement Suite</option>
                  <option value="Self Study Library">📖 Premium Self-Study Library</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5 font-display">
                  <FileText size={14} className="text-gold" />
                  <span>Your Message</span>
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  placeholder="Share details about your current college, qualification, or any specific help you need."
                  className="w-full bg-slate-50 text-slate-950 border border-slate-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all font-medium resize-none"
                />
              </div>

              {/* Submit Button - Styled as Accent Gold button with Navy Blue text */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                className="w-full bg-gold hover:bg-gold/90 text-navy font-black py-4 rounded-xl text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-md cursor-pointer transition-colors mt-6 font-display"
              >
                <Send size={16} />
                <span>Submit Application</span>
              </motion.button>
            </form>

            {/* Test submission viewer for developer/admin review */}
            {submissions.length > 0 && (
              <div className="mt-8 border-t border-slate-100 pt-6 font-sans">
                <button
                  type="button"
                  id="view-submissions-toggle"
                  onClick={() => setShowSubmissions(!showSubmissions)}
                  className="text-xs font-bold text-slate-500 hover:text-navy transition-colors flex items-center gap-1.5 focus:outline-none cursor-pointer font-display"
                >
                  {showSubmissions ? <EyeOff size={14} /> : <Eye size={14} />}
                  <span>{showSubmissions ? 'Hide Recent Submissions' : `View Recent Submissions (${submissions.length})`}</span>
                </button>

                <AnimatePresence>
                  {showSubmissions && (
                    <motion.div
                      id="submissions-list"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 space-y-3 max-h-56 overflow-y-auto pr-1"
                    >
                      {submissions.map((item) => (
                        <div
                          key={item.id}
                          id={`submission-item-${item.id}`}
                          className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-xs space-y-1 relative shadow-sm"
                        >
                          <button
                            type="button"
                            onClick={() => handleDeleteEnquiry(item.id)}
                            className="absolute top-3 right-3 text-slate-400 hover:text-rose-500 font-bold transition-colors cursor-pointer"
                            title="Delete submission logs"
                          >
                            ✕
                          </button>
                          <div className="flex justify-between font-bold text-navy">
                            <span>{item.name}</span>
                            <span className="text-slate-400 font-mono text-[10px]">{item.submittedAt}</span>
                          </div>
                          <div className="text-slate-600 font-medium space-y-1">
                            <p>📞 {item.mobile}</p>
                            <p>✉️ {item.email}</p>
                            <p className="text-gold font-bold">📚 {item.course}</p>
                            {item.message && <p className="text-slate-500 italic bg-white border p-2 rounded-lg mt-1">" {item.message} "</p>}
                            
                            {/* Option to re-open WhatsApp manually */}
                            <a
                              href={getWhatsAppUrl(item)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 mt-2 text-[10px] bg-whatsapp-green text-white px-2 py-1 rounded font-bold"
                            >
                              <MessageSquareCode size={10} />
                              <span>Resend on WhatsApp</span>
                            </a>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Success Modal Overlay */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            id="success-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSuccessModal(false)}
            className="fixed inset-0 bg-navy/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              id="success-modal-box"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border border-slate-200 rounded-3xl p-8 max-w-sm w-full text-center space-y-6 shadow-2xl font-sans"
            >
              <div className="inline-flex bg-emerald-50 text-emerald-500 p-4 rounded-full border border-emerald-100 mx-auto">
                <CheckCircle size={44} className="stroke-[2.5]" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-navy tracking-tight font-display">Application Submitted!</h3>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">
                  We have opened WhatsApp to send your application in the proper format. If it did not open automatically, click the button below!
                </p>
              </div>

              {/* Direct manual WhatsApp trigger button - official WhatsApp color */}
              {latestSubmission && (
                <a
                  href={getWhatsAppUrl(latestSubmission)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-whatsapp-green hover:bg-whatsapp-green/90 text-white font-extrabold py-3.5 rounded-xl text-sm transition-colors cursor-pointer shadow-md flex items-center justify-center gap-2 font-display"
                >
                  <MessageSquareCode size={18} />
                  <span>Send WhatsApp Message</span>
                </a>
              )}

              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Back to Academy Website
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
