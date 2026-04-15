import { useNavigate } from 'react-router-dom';
import { Sparkles, ShieldCheck, Gavel, Clock, ArrowRight, Zap } from 'lucide-react';

const AiInsightsPanel = ({ aiInsights }) => {
  const navigate = useNavigate();

  if (!aiInsights) return (
    <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-white/10 p-8 text-center">
      <Zap className="mx-auto text-white/20 mb-4" size={40} />
      <h3 className="text-lg font-bold text-white/40">No AI analysis available</h3>
    </div>
  );

  const { legalStrength, forumToApproach, timeLimit, summary } = aiInsights;

  const getStrengthColor = (strength) => {
    if (strength === 'Strong') return 'text-emerald-400';
    if (strength === 'Moderate') return 'text-amber-400';
    return 'text-red-400';
  };

  return (
    <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden shadow-2xl shadow-black/40 h-full flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-lg font-bold text-white">AI Legal Analysis</h2>
          <div className="ml-auto flex items-center gap-1.5 px-2.5 py-1 bg-white/20 rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] font-black uppercase text-white">Gemini 1.5</span>
          </div>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="mb-6">
          <h3 className="text-xs font-black uppercase tracking-widest text-white/30 mb-2">Case Summary</h3>
          <p className="text-sm text-white/70 italic leading-relaxed">"{summary}"</p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-center">
            <ShieldCheck className={`mx-auto mb-2 ${getStrengthColor(legalStrength)}`} size={20} />
            <p className={`text-lg font-black ${getStrengthColor(legalStrength)}`}>{legalStrength}</p>
            <p className="text-[10px] font-bold text-white/30 uppercase">Strength</p>
          </div>
          <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-center">
            <Gavel className="mx-auto mb-2 text-purple-400" size={20} />
            <p className="text-sm font-bold text-white truncate px-1">{forumToApproach}</p>
            <p className="text-[10px] font-bold text-white/30 uppercase">Forum</p>
          </div>
          <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-center">
            <Clock className="mx-auto mb-2 text-pink-400" size={20} />
            <p className="text-sm font-bold text-white">{timeLimit || 'N/A'}</p>
            <p className="text-[10px] font-bold text-white/30 uppercase">Deadline</p>
          </div>
        </div>

        <div className="mt-auto">
          <button
            onClick={() => navigate('/legal-insights', { state: { analysis: aiInsights } })}
            className="w-full py-4 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 text-indigo-300 font-bold rounded-2xl transition-all flex items-center justify-center gap-2 group"
          >
            View Detailed Legal Analysis 
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AiInsightsPanel;
