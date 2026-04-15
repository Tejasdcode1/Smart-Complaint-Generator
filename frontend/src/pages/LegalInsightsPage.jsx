import { useLocation, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Scale, 
  ShieldCheck, 
  Gavel, 
  Clock, 
  ChevronLeft, 
  ArrowRight,
  Info,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  BookOpen
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const LegalInsightsPage = () => {
  const location = useLocation();
  const { analysis, complaintData } = location.state || {};

  if (!analysis) {
    return <Navigate to="/complaint" replace />;
  }

  const {
    summary,
    legalStrength,
    applicableLaws,
    recommendedActions,
    forumToApproach,
    timeLimit
  } = analysis;

  const strengthConfig = {
    Strong: { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', icon: ShieldCheck },
    Moderate: { color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', icon: Info },
    Weak: { color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', icon: AlertCircle }
  };

  const StrengthIcon = strengthConfig[legalStrength]?.icon || Info;

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <Link 
          to="/complaint" 
          className="inline-flex items-center gap-2 text-white/40 hover:text-white mb-8 group transition-colors"
        >
          <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> 
          Back to Complaint Generator
        </Link>

        {/* ── Header ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
                <BookOpen className="text-indigo-400" size={24} />
              </div>
              <h1 className="text-3xl font-black">Legal Insights & Analysis</h1>
            </div>
            <p className="text-xl text-white/60 leading-relaxed mb-6">
              AI-generated analysis of your consumer rights based on the Consumer Protection Act 2019 and related Indian laws.
            </p>
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-xs font-black uppercase tracking-widest text-white/30 mb-3">Case Summary</h3>
              <p className="text-white/80 leading-relaxed italic">"{summary}"</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className={`p-6 rounded-3xl border ${strengthConfig[legalStrength]?.bg} ${strengthConfig[legalStrength]?.border}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-white/60">Case Strength</h3>
                <StrengthIcon className={strengthConfig[legalStrength]?.color} size={20} />
              </div>
              <div className={`text-3xl font-black ${strengthConfig[legalStrength]?.color}`}>
                {legalStrength}
              </div>
              <p className="text-xs text-white/40 mt-2">Based on current evidence and legal precedents.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <Clock className="text-indigo-400 mb-2" size={18} />
                <h4 className="text-[10px] font-black uppercase text-white/30">Time Limit</h4>
                <p className="text-sm font-bold">{timeLimit || 'N/A'}</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <Gavel className="text-purple-400 mb-2" size={18} />
                <h4 className="text-[10px] font-black uppercase text-white/30">Forum</h4>
                <p className="text-sm font-bold truncate" title={forumToApproach}>{forumToApproach}</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Laws Breakdown ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-12">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Scale className="text-indigo-400" /> Applicable Laws & Sections
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {applicableLaws.map((law, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative bg-gray-900 border border-white/10 rounded-3xl p-8 hover:border-indigo-500/30 transition-all shadow-xl"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Scale size={80} />
                  </div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 rounded-full text-[10px] font-black uppercase border border-indigo-500/20">
                        Section {law.section || 'General'}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3 group-hover:text-indigo-400 transition-colors">
                      {law.name}
                    </h3>
                    
                    <div className="space-y-4 mt-6">
                      <div>
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-2 flex items-center gap-1.5">
                          <Info size={12} /> Simple Explanation
                        </h4>
                        <p className="text-sm text-white/60 leading-relaxed font-medium">
                          {law.relevance}
                        </p>
                      </div>

                      <div className="flex gap-4 pt-4 border-t border-white/5">
                        <div className="flex-1">
                          <h4 className="text-[10px] font-black uppercase tracking-widest text-emerald-400 mb-1">Your Right</h4>
                          <p className="text-xs text-white/40">You are protected from this violation.</p>
                        </div>
                        <div className="flex-1 border-l border-white/5 pl-4">
                          <h4 className="text-[10px] font-black uppercase tracking-widest text-red-400 mb-1">Company's Duty</h4>
                          <p className="text-xs text-white/40">The opponent is bound by this section.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-12">
            <div className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border border-indigo-500/20 rounded-3xl p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <CheckCircle2 className="text-emerald-400" /> Recommended Next Steps
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendedActions.map((action, i) => (
                  <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-sm">
                      {i + 1}
                    </div>
                    <p className="text-sm font-medium text-white/80">{action}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 p-8 bg-amber-500/5 border border-amber-500/20 rounded-3xl flex items-start gap-4">
          <AlertCircle className="text-amber-400 flex-shrink-0 mt-1" size={24} />
          <div>
            <h4 className="text-amber-400 font-bold mb-1">Important Legal Notice</h4>
            <p className="text-sm text-amber-400/60 leading-relaxed">
              This analysis is generated by Artificial Intelligence for educational purposes only. It does not constitute formal legal advice. While our model stays updated with Indian Law (Consumer Protection Act 2019), legal situations are nuanced. Always consult with a registered advocate before filing formal litigation.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default LegalInsightsPage;
