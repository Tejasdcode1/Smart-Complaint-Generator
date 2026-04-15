import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }
  })
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

const Section = ({ children, className = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.section>
  );
};

const features = [
  {
    icon: '🤖',
    title: 'Gemini AI Legal Analysis',
    desc: 'Google Gemini scans your complaint and identifies the exact laws applicable to your case with legal strength ratings.',
    color: 'from-indigo-500/20 to-purple-500/10'
  },
  {
    icon: '📜',
    title: 'Auto Law Detection',
    desc: 'Our engine cross-references your issue against the Consumer Protection Act 2019, IT Act, RERA, and 20+ other laws.',
    color: 'from-blue-500/20 to-cyan-500/10'
  },
  {
    icon: '📄',
    title: 'Professional Letters',
    desc: 'Generates court-ready complaint letters formatted for consumer forums, regulatory bodies, and company escalation.',
    color: 'from-emerald-500/20 to-teal-500/10'
  },
  {
    icon: '✍️',
    title: 'Manual AI Assistant',
    desc: 'Write your own complaint and get real-time AI feedback on tone, grammar, and critical legal gaps you might have missed.',
    color: 'from-amber-500/20 to-orange-500/10'
  },
  {
    icon: '🔍',
    title: 'Deep Legal Insights',
    desc: 'Complex laws explained in simple English. Know exactly why a section applies to your case and who is bound by it.',
    color: 'from-pink-500/20 to-rose-500/10'
  },
  {
    icon: '⚡',
    title: 'Instant Results',
    desc: 'Get your AI-analyzed complaint with legal recommendations in seconds — no waiting, no forms, no lawyers.',
    color: 'from-violet-500/20 to-indigo-500/10'
  },
];

const stats = [
  { value: '20+', label: 'Laws Covered' },
  { value: '100%', label: 'Free to Use' },
  { value: 'AI', label: 'Gemini Powered' },
  { value: '⚡', label: 'Instant Results' },
];

const steps = [
  { n: '01', title: 'Describe Your Issue', desc: 'Tell us what happened — the company, the problem, and the amount involved.' },
  { n: '02', title: 'AI Scans Your Case', desc: 'Gemini AI analyzes your complaint and identifies the strongest laws for your situation.' },
  { n: '03', title: 'Get Your Letter', desc: 'A professional complaint letter is generated with legal citations, ready to submit.' },
  { n: '04', title: 'Take Action', desc: 'Download your PDF and send it to the company, consumer forum, or ombudsman.' },
];

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Ambient glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-indigo-700/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-700/15 rounded-full blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-900/10 rounded-full blur-[120px]" />
        </div>

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        <div className="relative max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-300 text-sm font-medium mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            Powered by Google Gemini AI • Free to Use
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight mb-4 sm:mb-6 leading-[1.05]"
          >
            Know Your Rights.<br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Fight Back Smarter.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg lg:text-xl text-white/60 max-w-2xl mx-auto mb-6 sm:mb-10 px-4 leading-relaxed"
          >
            Describe your consumer complaint. Our AI identifies the exact laws that apply, 
            generates a professional complaint letter, and guides you on next steps — in seconds.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4"
          >
            <Link
              to="/register"
              className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl sm:rounded-2xl font-bold text-sm sm:text-lg shadow-2xl shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all duration-300 hover:-translate-y-0.5 text-center"
            >
              Get Started — It's Free
            </Link>
            <Link
              to="/how-it-works"
              className="px-6 sm:px-8 py-3 sm:py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white rounded-xl sm:rounded-2xl font-semibold text-sm sm:text-lg transition-all duration-300 hover:-translate-y-0.5 text-center"
            >
              How It Works →
            </Link>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-8 sm:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-lg mx-auto px-4"
          >
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-xl sm:text-2xl font-black text-white">{s.value}</div>
                <div className="text-xs text-white/40 mt-1 truncate">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
        >
          <span className="text-xs">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* ── HOW IT WORKS (MINI) ── */}
      <Section className="py-16 sm:py-24 px-4 bg-gray-900/50">
        <div className="max-w-5xl mx-auto">
          <motion.div variants={fadeUp} className="text-center mb-8 sm:mb-16">
            <p className="text-indigo-400 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2 sm:mb-3">The Process</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white">Simple. Fast. Effective.</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {steps.map((step, i) => (
              <motion.div key={step.n} variants={fadeUp} custom={i} className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600/30 to-purple-600/20 border border-indigo-500/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-indigo-300 font-black text-lg">{step.n}</span>
                </div>
                <h3 className="text-white font-bold mb-2">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── FEATURES ── */}
      <Section className="py-16 sm:py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div variants={fadeUp} className="text-center mb-8 sm:mb-16">
            <p className="text-purple-400 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2 sm:mb-3">Features</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white">Everything You Need to Win</h2>
            <p className="text-white/50 text-sm sm:text-base mt-3 sm:mt-4 max-w-xl mx-auto px-2">Complete AI-powered legal assistance from complaint generation to forum guidance — all in one place.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                variants={fadeUp}
                custom={i}
                className={`bg-gradient-to-br ${f.color} border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:border-white/20 hover:-translate-y-1 transition-all duration-300 group`}
              >
                <div className="text-2xl sm:text-3xl mb-3 sm:mb-4">{f.icon}</div>
                <h3 className="text-white font-bold text-base sm:text-lg mb-2 group-hover:text-indigo-300 transition-colors">{f.title}</h3>
                <p className="text-white/55 text-xs sm:text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── CTA BANNER ── */}
      <Section className="py-16 sm:py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={fadeUp}
            className="relative bg-gradient-to-r from-indigo-600/20 via-purple-600/20 to-indigo-600/20 border border-indigo-500/20 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 text-center overflow-hidden"
          >
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
            </div>
            <div className="relative">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-3 sm:mb-4">Ready to Fight for Your Rights?</h2>
              <p className="text-white/60 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 max-w-xl mx-auto px-2">Join thousands of consumers who've used our AI to understand their rights and get justice.</p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <Link
                  to="/register"
                  className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl sm:rounded-2xl font-bold text-sm sm:text-lg shadow-2xl shadow-indigo-500/40 transition-all hover:-translate-y-0.5"
                >
                  Create Free Account
                </Link>
                <Link
                  to="/complaint"
                  className="px-6 sm:px-8 py-3 sm:py-4 bg-white/10 hover:bg-white/15 border border-white/20 text-white rounded-xl sm:rounded-2xl font-semibold text-sm sm:text-lg transition-all hover:-translate-y-0.5"
                >
                  Try Without Account
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      <Footer />
    </div>
  );
};

export default LandingPage;
