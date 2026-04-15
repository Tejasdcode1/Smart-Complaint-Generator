const NextStepsCard = ({ nextSteps }) => {
  if (!nextSteps || nextSteps.length === 0) return null;

  return (
    <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden shadow-2xl shadow-black/40">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-violet-600 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-white">Recommended Next Steps</h2>
        </div>
      </div>

      <div className="p-5">
        <ol className="space-y-3">
          {nextSteps.map((step, index) => (
            <li
              key={index}
              className="flex items-start gap-3 p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl hover:bg-purple-500/15 transition-colors duration-200"
            >
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-purple-500 text-white flex items-center justify-center text-sm font-bold shadow-md shadow-purple-500/30">
                {index + 1}
              </span>
              <span className="text-gray-300 pt-0.5">{step}</span>
            </li>
          ))}
        </ol>

        <div className="mt-5 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl">
          <div className="flex items-start gap-3">
            <div className="p-1.5 bg-amber-500/20 rounded-lg">
              <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-amber-400">Pro Tip</p>
              <p className="text-sm text-amber-400/70 mt-1">
                Keep records of all communications with the company. Consider sending your complaint via email with read receipt or certified mail for proof of delivery.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NextStepsCard;
