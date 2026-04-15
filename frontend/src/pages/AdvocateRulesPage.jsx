import { useState, useEffect } from 'react';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { getAdvocateRules } from '../services/advocateService';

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

const defaultRules = [
  {
    id: 1,
    category: 'Professional Conduct',
    title: 'Client Confidentiality',
    description: 'Advocates must maintain the confidentiality of all client information and case details shared during professional engagement.',
    points: [
      'Never disclose client information without explicit consent',
      'Protect all privileged communications',
      'Follow applicable data protection laws',
      'Maintain confidentiality even after case termination'
    ],
    priority: 'High'
  },
  {
    id: 2,
    category: 'Professional Conduct',
    title: 'Conflict of Interest',
    description: 'Advocates must avoid conflicts of interest that could compromise their professional judgment or client interests.',
    points: [
      'Disclose potential conflicts immediately',
      'Refuse cases where conflicts cannot be resolved',
      'Maintain independence from opposing parties',
      'Regular conflict checks for all new cases'
    ],
    priority: 'High'
  },
  {
    id: 3,
    category: 'Case Management',
    title: 'Timely Case Updates',
    description: 'Advocates are required to provide regular and timely updates to clients about their case progress.',
    points: [
      'Provide updates within 7 days of significant developments',
      'Maintain open communication channels',
      'Document all client communications',
      'Respond to inquiries within 48 hours'
    ],
    priority: 'High'
  },
  {
    id: 4,
    category: 'Case Management',
    title: 'Documentation Standards',
    description: 'All case files must be properly documented and maintained according to professional standards.',
    points: [
      'Maintain comprehensive case files',
      'Record all legal research and analysis',
      'Keep accurate billing records',
      'Preserve documents for minimum 7 years'
    ],
    priority: 'Medium'
  },
  {
    id: 5,
    category: 'Ethical Standards',
    title: 'Truthfulness & Honesty',
    description: 'Advocates must be truthful in all professional interactions and avoid misrepresentation.',
    points: [
      'Never file false statements with courts',
      'Disclose material facts and adverse precedents',
      'Avoid misleading clients about outcomes',
      'Report misconduct by other professionals'
    ],
    priority: 'High'
  },
  {
    id: 6,
    category: 'Ethical Standards',
    title: 'Professional Competence',
    description: 'Advocates must maintain professional competence and pursue continuous legal education.',
    points: [
      'Accept only cases within area of expertise',
      'Conduct thorough legal research',
      'Update knowledge of applicable laws',
      'Pursue continuing legal education'
    ],
    priority: 'Medium'
  },
  {
    id: 7,
    category: 'Fee Management',
    title: 'Fair Fee Structure',
    description: 'Advocate fees must be reasonable and clearly communicated to clients upfront.',
    points: [
      'Disclose all fees before engagement',
      'Justify fees based on services rendered',
      'Avoid excessive or contingent fee rates',
      'Provide itemized billing statements'
    ],
    priority: 'High'
  },
  {
    id: 8,
    category: 'Court Conduct',
    title: 'Courtroom Conduct',
    description: 'Advocates must conduct themselves professionally and respectfully in court proceedings.',
    points: [
      'Treat judges and opposing counsel with respect',
      'Adhere to court rules and procedures',
      'Avoid unethical tactics and harassment',
      'Maintain professional demeanor'
    ],
    priority: 'Medium'
  }
];

const AdvocateRulesPage = () => {
  const [rules, setRules] = useState(defaultRules);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedRule, setExpandedRule] = useState(null);

  useEffect(() => {
    const loadRules = async () => {
      try {
        // Try to fetch from backend, fallback to defaults
        const data = await getAdvocateRules();
        setRules(data && data.length > 0 ? data : defaultRules);
      } catch (error) {
        console.log('Using default rules');
        setRules(defaultRules);
      } finally {
        setLoading(false);
      }
    };

    loadRules();
  }, []);

  const categories = ['All', ...new Set(rules.map(r => r.category))];
  const filteredRules = selectedCategory === 'All' 
    ? rules 
    : rules.filter(r => r.category === selectedCategory);

  const priorityColor = (priority) => {
    switch(priority) {
      case 'High': return 'bg-red-500/10 text-red-300 border-red-500/20';
      case 'Medium': return 'bg-amber-500/10 text-amber-300 border-amber-500/20';
      case 'Low': return 'bg-blue-500/10 text-blue-300 border-blue-500/20';
      default: return 'bg-white/5 text-white/60 border-white/10';
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20 px-4 sm:px-6">
        {/* Ambient glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/3 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-indigo-700/20 rounded-full blur-[80px] sm:blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-purple-700/15 rounded-full blur-[80px] sm:blur-[100px]" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-4 sm:mb-6 leading-tight"
          >
            Advocate Professional
            <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Code of Conduct
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-base sm:text-lg text-white/60 max-w-2xl mx-auto leading-relaxed"
          >
            Professional guidelines and ethical standards that all legal advocates must follow to ensure quality client service and maintain professional integrity.
          </motion.p>
        </div>
      </section>

      {/* ── CATEGORY FILTER ── */}
      <Section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex flex-wrap gap-2 sm:gap-3 justify-center mb-8 sm:mb-12">
          {categories.map((category, idx) => (
            <motion.button
              key={category}
              custom={idx}
              variants={fadeUp}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 sm:px-4 py-2 rounded-full text-sm sm:text-base font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                  : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </Section>

      {/* ── RULES GRID ── */}
      <Section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-white/60">Loading advocate rules...</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredRules.map((rule, idx) => (
              <motion.div
                key={rule.id}
                custom={idx}
                variants={fadeUp}
                className="group cursor-pointer"
                onClick={() => setExpandedRule(expandedRule === rule.id ? null : rule.id)}
              >
                <div className="h-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-indigo-500/30 rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:bg-white/[0.08]">
                  <div className="flex items-start justify-between mb-3 sm:mb-4">
                    <div className="flex-1">
                      <p className="text-xs sm:text-sm text-indigo-300 font-semibold mb-1 sm:mb-2">{rule.category}</p>
                      <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                        {rule.title}
                      </h3>
                    </div>
                    <span className={`ml-2 px-2 sm:px-3 py-1 rounded-full text-xs font-semibold border flex-shrink-0 ${priorityColor(rule.priority)}`}>
                      {rule.priority}
                    </span>
                  </div>

                  <p className="text-white/60 text-sm sm:text-base mb-4 sm:mb-5 leading-relaxed">
                    {rule.description}
                  </p>

                  {/* Expandable content */}
                  <motion.div
                    initial={false}
                    animate={{ height: expandedRule === rule.id ? 'auto' : 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mb-3 sm:mb-4 pt-2 sm:pt-3 border-t border-white/10">
                      <p className="text-xs sm:text-sm font-semibold text-indigo-300 mb-2 sm:mb-3">Key Points:</p>
                      <ul className="space-y-2">
                        {rule.points.map((point, i) => (
                          <li key={i} className="text-white/60 text-xs sm:text-sm flex gap-2">
                            <span className="text-indigo-400 flex-shrink-0">✓</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>

                  <div className="text-indigo-400 text-xs sm:text-sm font-semibold group-hover:translate-x-1 transition-transform">
                    {expandedRule === rule.id ? '− Hide Details' : '+ Show Details'}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </Section>

      {/* ── INFO SECTION ── */}
      <Section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          <motion.div
            custom={0}
            variants={fadeUp}
            className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-2xl p-6 sm:p-8"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center gap-2">
              <span className="text-2xl">📋</span>
              Why These Rules?
            </h3>
            <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-4 sm:mb-5">
              These rules ensure advocates maintain the highest standards of professional conduct, protect client interests, and uphold the integrity of the legal system. Compliance with these guidelines is mandatory.
            </p>
            <ul className="space-y-2 text-white/60 text-xs sm:text-sm">
              <li className="flex gap-2"><span className="text-indigo-400">✓</span> Protects client rights</li>
              <li className="flex gap-2"><span className="text-indigo-400">✓</span> Maintains professional standards</li>
              <li className="flex gap-2"><span className="text-indigo-400">✓</span> Ensures fair legal practice</li>
            </ul>
          </motion.div>

          <motion.div
            custom={1}
            variants={fadeUp}
            className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 rounded-2xl p-6 sm:p-8"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center gap-2">
              <span className="text-2xl">⚖️</span>
              Enforcement
            </h3>
            <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-4 sm:mb-5">
              Violations of these professional rules may result in disciplinary action by the Bar Council, including reprimand, suspension, or disbarment. Clients can file complaints through the relevant bar association.
            </p>
            <ul className="space-y-2 text-white/60 text-xs sm:text-sm">
              <li className="flex gap-2"><span className="text-emerald-400">✓</span> Bar Council enforcement</li>
              <li className="flex gap-2"><span className="text-emerald-400">✓</span> Client complaint mechanism</li>
              <li className="flex gap-2"><span className="text-emerald-400">✓</span> Professional accountability</li>
            </ul>
          </motion.div>
        </div>
      </Section>

      <Footer />
    </div>
  );
};

export default AdvocateRulesPage;
