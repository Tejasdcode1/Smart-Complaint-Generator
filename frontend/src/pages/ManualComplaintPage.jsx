import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileEdit, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Info, 
  Eraser, 
  Save, 
  ArrowRight,
  ShieldCheck,
  Zap,
  MessageSquareText
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import api from '../services/adminService'; 

const ManualComplaintPage = () => {
  const [draft, setDraft] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    if (!draft.trim()) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      const response = await api.analyzeDraft(draft);
      setAnalysis(response.data);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Failed to analyze draft. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    if (window.confirm('Clear your draft? This cannot be undone.')) {
      setDraft('');
      setAnalysis(null);
    }
  };

  const ScoreBadge = ({ label, score }) => (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center">
      <div className={`text-2xl font-black mb-1 ${score > 7 ? 'text-emerald-400' : score > 4 ? 'text-amber-400' : 'text-red-400'}`}>
        {score}/10
      </div>
      <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">{label}</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8 h-full">
          
          {/* ── Editor Section ── */}
          <div className="flex-1 flex flex-col space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
                  <FileEdit className="text-indigo-400" size={20} />
                </div>
                <div>
                  <h1 className="text-xl font-bold">Write Your Complaint</h1>
                  <p className="text-white/40 text-xs text-indigo-400/60">Manual Draft Mode</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={handleClear}
                  className="p-2.5 bg-white/5 hover:bg-red-500/10 border border-white/10 hover:border-red-500/20 rounded-xl text-white/40 hover:text-red-400 transition-all"
                  title="Clear Draft"
                >
                  <Eraser size={20} />
                </button>
              </div>
            </div>

            <div className="relative flex-1 group">
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Start writing your complaint here... Describe the issue, the company, and what you want. Click 'Analyze with AI' when you're ready for feedback."
                className="w-full h-[500px] lg:h-full min-h-[500px] p-6 rounded-3xl bg-gray-900/50 border-2 border-white/5 focus:border-indigo-500/30 focus:bg-gray-900/80 transition-all text-white placeholder-white/20 resize-none outline-none leading-relaxed"
              />
              <div className="absolute bottom-6 right-6 flex items-center gap-1 text-[10px] text-white/20 font-mono">
                {draft.length} CHARACTERS
              </div>
            </div>

            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !draft.trim()}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 font-bold text-lg shadow-xl shadow-indigo-600/20 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {isAnalyzing ? (
                <>
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                    <Zap size={20} className="text-amber-400" />
                  </motion.div>
                  AI is Analyzing Your Draft...
                </>
              ) : (
                <>
                  <Sparkles size={20} /> Analyze with Gemini AI
                </>
              )}
            </button>
          </div>

          {/* ── AI Feedback Panel ── */}
          <div className="lg:w-[400px] space-y-6">
            <div className="bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 h-full min-h-[400px] shadow-2xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 pointer-events-none opacity-10">
                <Sparkles size={120} className="text-indigo-500" />
              </div>

              {!analysis && !isAnalyzing && (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-center justify-center mb-4">
                    <MessageSquareText className="text-indigo-400" size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Legal Feedback Panel</h3>
                  <p className="text-white/40 text-sm max-w-[200px]">
                    Your AI-powered grammar, tone, and legal analysis will appear here.
                  </p>
                </div>
              )}

              {isAnalyzing && (
                <div className="space-y-6 animate-pulse">
                  <div className="flex gap-4">
                    <div className="h-20 bg-white/5 rounded-2xl flex-1" />
                    <div className="h-20 bg-white/5 rounded-2xl flex-1" />
                  </div>
                  <div className="h-4 w-1/2 bg-white/5 rounded" />
                  <div className="space-y-3">
                    <div className="h-24 bg-white/5 rounded-2xl" />
                    <div className="h-24 bg-white/5 rounded-2xl" />
                  </div>
                </div>
              )}

              {analysis && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6 h-full overflow-y-auto pr-2 custom-scrollbar"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <ScoreBadge label="Grammar" score={analysis.grammarScore} />
                    <ScoreBadge label="Clarity" score={analysis.clarityScore} />
                  </div>

                  {/* Suggestions */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-black uppercase tracking-widest text-indigo-400">AI Suggestions</h4>
                    {analysis.suggestions.map((s, i) => (
                      <div key={i} className="group p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500/30 transition-all">
                        <div className="flex items-start gap-3">
                          <div className={`mt-0.5 p-1 rounded-lg ${
                            s.type === 'add' ? 'bg-emerald-500/20 text-emerald-400' : 
                            s.type === 'remove' ? 'bg-red-500/20 text-red-400' : 
                            'bg-amber-500/20 text-amber-400'
                          }`}>
                            {s.type === 'add' ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
                          </div>
                          <p className="text-sm text-white/80 leading-relaxed font-medium">{s.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Missing Elements */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-black uppercase tracking-widest text-red-400">Missing Elements</h4>
                    <div className="flex flex-wrap gap-2">
                      {analysis.missingElements.map((el, i) => (
                        <span key={i} className="px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold">
                          + {el}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Legal Strengthening */}
                  <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 relative overflow-hidden group">
                    <ShieldCheck className="absolute -right-2 -bottom-2 text-indigo-500/10 group-hover:scale-110 transition-transform" size={80} />
                    <h4 className="text-xs font-black uppercase tracking-widest text-indigo-300 mb-2">Legal Strength</h4>
                    <p className="text-sm text-indigo-200/80 leading-relaxed relative z-10">{analysis.legalStrengthening}</p>
                  </div>

                  {/* Tone Advice */}
                  <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20 group">
                    <h4 className="text-xs font-black uppercase tracking-widest text-purple-300 mb-2">Recommended Tone</h4>
                    <p className="text-sm text-purple-200/80 leading-relaxed capitalize">{analysis.improvedTone}</p>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ManualComplaintPage;
