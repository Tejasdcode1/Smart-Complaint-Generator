import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } })
};

const InView = ({ children, className = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'}
      variants={{ visible: { transition: { staggerChildren: 0.12 } } }} className={className}>
      {children}
    </motion.div>
  );
};

const steps = [
  {
    n: '01', color: 'indigo', icon: '✏️',
    title: 'Describe Your Problem',
    desc: 'Fill in the complaint form with:',
    points: ['Your name and contact details', 'The company or seller involved', 'What went wrong and when', 'The amount of money at stake (if any)'],
    tip: 'The more detail you provide, the more accurate the AI analysis will be.'
  },
  {
    n: '02', color: 'purple', icon: '🤖',
    title: 'Gemini AI Legal Analysis',
    desc: 'Our AI engine does the heavy lifting:',
    points: ['Scans your complaint text with Google Gemini', 'Identifies applicable consumer protection laws', 'Rates the legal strength of your case', 'Suggests the right forum to approach'],
    tip: 'This typically takes 2-5 seconds.'
  },
  {
    n: '03', color: 'pink', icon: '📄',
    title: 'Professional Letter Generated',
    desc: 'You receive a complete complaint package:',
    points: ['Formally worded complaint letter', 'Citations to specific law sections', 'Next steps and recommended actions', 'Suggested timeline for resolution'],
    tip: 'Letters are formatted for consumer forums, companies, and regulatory bodies.'
  },
  {
    n: '04', color: 'emerald', icon: '🚀',
    title: 'Download & Take Action',
    desc: 'Put your complaint to work:',
    points: ['Download professional PDF instantly', 'Email directly to the company', 'Submit to Consumer Forum or Ombudsman', 'Track progress in your dashboard'],
    tip: 'Most companies resolve complaints within 30 days of formal notice.'
  },
];

const faqs = [
  { q: 'Is this free to use?', a: 'Yes, completely free. Create an account to track all your complaints in one place.' },
  { q: 'Do I need a lawyer?', a: 'No. This tool provides legal information for consumer matters. For complex litigation, consult a lawyer.' },
  { q: 'Which laws does it cover?', a: 'Consumer Protection Act 2019, IT Act 2000, RERA, Banking Ombudsman, Telecom Regulatory guidelines, and 20+ more.' },
  { q: 'How accurate is the AI analysis?', a: 'Gemini is trained on extensive legal texts. However, always verify critical legal claims with the actual legislation.' },
  { q: 'Can I use this for court cases?', a: 'Yes, the generated letters are suitable for consumer courts, NCDRC, SCDRC, DCDRC, and company escalations.' },
  { q: 'Is my data private?', a: 'Your complaint data is private and never shared with third parties. Registered users can delete their data anytime.' },
];

const colorMap = {
  indigo: { border: 'border-indigo-500/30', bg: 'bg-indigo-500/10', text: 'text-indigo-300', num: 'from-indigo-600 to-indigo-800' },
  purple: { border: 'border-purple-500/30', bg: 'bg-purple-500/10', text: 'text-purple-300', num: 'from-purple-600 to-purple-800' },
  pink: { border: 'border-pink-500/30', bg: 'bg-pink-500/10', text: 'text-pink-300', num: 'from-pink-600 to-pink-800' },
  emerald: { border: 'border-emerald-500/30', bg: 'bg-emerald-500/10', text: 'text-emerald-300', num: 'from-emerald-600 to-emerald-800' },
};

const HowItWorksPage = () => {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-700/15 rounded-full blur-3xl" />
        </div>
        <InView className="max-w-4xl mx-auto text-center">
          <motion.p variants={fadeUp} className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-4">How It Works</motion.p>
          <motion.h1 variants={fadeUp} custom={1} className="text-5xl sm:text-6xl font-black mb-6 leading-tight">
            From Complaint to{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Legal Action</span>
            {' '}in 4 Steps
          </motion.h1>
          <motion.p variants={fadeUp} custom={2} className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            No legal knowledge required. Our AI does the complex work — you just describe what happened.
          </motion.p>
        </InView>
      </section>

      {/* Steps */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {steps.map((step, i) => {
            const c = colorMap[step.color];
            return (
              <InView key={step.n}>
                <motion.div
                  variants={fadeUp}
                  custom={i}
                  className={`bg-white/4 border ${c.border} rounded-3xl p-8 hover:bg-white/6 transition-all duration-300`}
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-shrink-0 flex flex-col items-center md:items-start gap-3">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${c.num} flex items-center justify-center text-white font-black text-xl shadow-lg`}>
                        {step.n}
                      </div>
                      <span className="text-3xl">{step.icon}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-2xl font-black text-white mb-2`}>{step.title}</h3>
                      <p className={`${c.text} font-medium mb-4`}>{step.desc}</p>
                      <ul className="space-y-2 mb-5">
                        {step.points.map((p, j) => (
                          <li key={j} className="flex items-center gap-2 text-white/70 text-sm">
                            <div className={`w-1.5 h-1.5 rounded-full ${c.text.replace('text-', 'bg-')}`} />
                            {p}
                          </li>
                        ))}
                      </ul>
                      <div className={`inline-flex items-center gap-2 px-4 py-2 ${c.bg} border ${c.border} rounded-xl text-sm ${c.text}`}>
                        💡 {step.tip}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </InView>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-gray-900/40">
        <div className="max-w-3xl mx-auto">
          <InView>
            <motion.div variants={fadeUp} className="text-center mb-12">
              <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">FAQ</p>
              <h2 className="text-4xl font-black text-white">Frequently Asked Questions</h2>
            </motion.div>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <motion.div key={i} variants={fadeUp} custom={i} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                  >
                    <span className="text-white font-semibold">{faq.q}</span>
                    <motion.svg
                      animate={{ rotate: openFaq === i ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="w-5 h-5 text-indigo-400 shrink-0"
                      fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </motion.svg>
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-white/60 text-sm leading-relaxed">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </InView>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <InView className="max-w-2xl mx-auto text-center">
          <motion.h2 variants={fadeUp} className="text-3xl font-black text-white mb-4">Ready to Get Started?</motion.h2>
          <motion.p variants={fadeUp} custom={1} className="text-white/60 mb-8">It takes less than 2 minutes to describe your issue and get your complaint letter.</motion.p>
          <motion.div variants={fadeUp} custom={2} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/complaint" className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-bold text-lg shadow-xl hover:-translate-y-0.5 transition-all inline-block">
              File a Complaint Now
            </Link>
            <Link to="/register" className="px-8 py-4 bg-white/5 border border-white/20 text-white rounded-2xl font-semibold text-lg hover:-translate-y-0.5 transition-all inline-block">
              Create Account
            </Link>
          </motion.div>
        </InView>
      </section>

      <Footer />
    </div>
  );
};

export default HowItWorksPage;
