import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } })
};

const InViewBlock = ({ children, className = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={{ visible: { transition: { staggerChildren: 0.12 } } }} className={className}>
      {children}
    </motion.div>
  );
};

const values = [
  { icon: '⚖️', title: 'Legal Accuracy', desc: 'Every law suggestion is cross-referenced against the actual text of Indian consumer protection legislation.' },
  { icon: '🔒', title: 'Privacy First', desc: 'Your complaint data is never shared with third parties. We use it solely to generate your letter.' },
  { icon: '🌐', title: 'Accessible to All', desc: 'No expensive lawyers needed. Everyone deserves to understand their legal rights — regardless of income.' },
  { icon: '⚡', title: 'Speed & Simplicity', desc: 'From complaint description to downloadable letter in under 60 seconds. No complex forms.' },
];

const AboutPage = () => (
  <div className="min-h-screen bg-gray-950 text-white">
    <Navbar />

    {/* Hero */}
    <section className="relative pt-32 pb-20 px-4 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-indigo-700/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-purple-700/10 rounded-full blur-3xl" />
      </div>
      <div className="max-w-4xl mx-auto text-center relative">
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-4"
        >
          About Us
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-6xl font-black mb-6 leading-tight"
        >
          Built for India's{' '}
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Consumers
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed"
        >
          We believe every consumer deserves access to quality legal information — without the barrier of expensive legal consultations.
        </motion.p>
      </div>
    </section>

    {/* Mission */}
    <section className="py-20 px-4 bg-gray-900/40">
      <div className="max-w-5xl mx-auto">
        <InViewBlock className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div variants={fadeUp}>
            <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">Our Mission</p>
            <h2 className="text-3xl font-black text-white mb-5 leading-tight">Making Consumer Justice Accessible to Everyone</h2>
            <p className="text-white/60 leading-relaxed mb-4">
              In India alone, millions of consumer complaints go unfiled every year — not because people don't have valid cases, but because they don't know where to start, which laws apply, or how to write a proper complaint letter.
            </p>
            <p className="text-white/60 leading-relaxed">
              We built this platform to bridge that gap. Using the power of Google Gemini AI, we scan your complaint, identify the exact legislation that protects you, and generate a professional letter that consumer forums and companies take seriously.
            </p>
          </motion.div>
          <motion.div variants={fadeUp} custom={1}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Consumer Protection Act 2019', tag: 'Primary Law' },
                { label: 'IT Act 2000', tag: 'Digital Complaints' },
                { label: 'RERA Act', tag: 'Real Estate' },
                { label: 'Banking Ombudsman', tag: 'Financial' },
              ].map((item) => (
                <div key={item.label} className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:border-indigo-500/30 transition-all">
                  <span className="text-xs text-indigo-400 font-medium">{item.tag}</span>
                  <p className="text-white text-sm font-semibold mt-1 leading-snug">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </InViewBlock>
      </div>
    </section>

    {/* Values */}
    <section className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <InViewBlock>
          <motion.div variants={fadeUp} className="text-center mb-14">
            <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3">What We Stand For</p>
            <h2 className="text-4xl font-black text-white">Our Core Values</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                custom={i}
                className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-2xl p-6 hover:border-indigo-500/30 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="text-white font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </InViewBlock>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 px-4 bg-gray-900/40">
      <InViewBlock className="max-w-2xl mx-auto text-center">
        <motion.h2 variants={fadeUp} className="text-3xl font-black text-white mb-4">Start Protecting Your Rights Today</motion.h2>
        <motion.p variants={fadeUp} custom={1} className="text-white/60 mb-8">Create a free account and file your first complaint in under 2 minutes.</motion.p>
        <motion.div variants={fadeUp} custom={2}>
          <Link to="/register" className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all hover:-translate-y-0.5 inline-block">
            Create Free Account
          </Link>
        </motion.div>
      </InViewBlock>
    </section>

    <Footer />
  </div>
);

export default AboutPage;
