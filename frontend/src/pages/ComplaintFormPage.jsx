import { motion } from 'framer-motion';
import useComplaintGenerator from '../hooks/useComplaintGenerator';
import ComplaintForm from '../components/ComplaintForm';
import ComplaintPreview from '../components/ComplaintPreview';
import LawSuggestionList from '../components/LawSuggestionList';
import NextStepsCard from '../components/NextStepsCard';
import AiInsightsPanel from '../components/AiInsightsPanel';
import { useUserAuth } from '../hooks/useUserAuth';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const ComplaintFormPage = () => {
  const { user } = useUserAuth();
  const {
    complaintResult,
    isLoading,
    error,
    aiQuotaExceeded,
    aiWarning,
    quotaType,
    generateComplaint,
    downloadPDF,
    reset,
    clearError
  } = useComplaintGenerator();

  const handleSubmit = async (formData) => await generateComplaint(formData);
  const handleDownloadPDF = async (complaintText) => await downloadPDF(complaintText);
  const handleReset = () => { reset(); clearError(); };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />

      {/* ── Hero Banner ── */}
      <div className="relative pt-16 pb-10 overflow-hidden">
        {/* Ambient glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/3 w-[500px] h-[300px] bg-indigo-700/20 rounded-full blur-[80px]" />
          <div className="absolute top-0 right-1/4 w-[400px] h-[250px] bg-purple-700/15 rounded-full blur-[80px]" />
        </div>
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4"
          >
            <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl backdrop-blur-sm">
              <svg className="w-10 h-10 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
              </svg>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-300 text-xs font-medium mb-2">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                Powered by Google Gemini AI
              </div>
              <h1 className="text-3xl font-black tracking-tight text-white">File a Complaint</h1>
              <p className="text-white/50 mt-1">AI-powered legal analysis · Professional complaint letters</p>
            </div>
          </motion.div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Error Banner */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-5 bg-red-900/30 border border-red-500/30 rounded-2xl flex items-start gap-4"
          >
            <div className="p-2 bg-red-500/20 rounded-xl">
              <svg className="w-6 h-6 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-red-300 font-semibold">Error</p>
              <p className="text-red-400/80 mt-0.5">{error}</p>
            </div>
            <button
              onClick={clearError}
              className="p-2 text-red-500 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </motion.div>
        )}

        {/* AI Quota Warning Banner */}
        {aiQuotaExceeded && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-5 bg-amber-900/20 border border-amber-500/30 rounded-2xl flex items-start gap-4"
          >
            <div className="p-2 bg-amber-500/20 rounded-xl flex-shrink-0">
              <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              </svg>
            </div>
            <div className="flex-1">
              {quotaType === 'daily' ? (
                <>
                  <p className="text-amber-300 font-semibold">Daily AI Quota Exhausted</p>
                  <p className="text-amber-400/70 text-sm mt-1">
                    Your Gemini free-tier key has used all <span className="font-medium text-amber-300">1 500 daily requests</span>.
                    The quota resets at midnight Pacific Time. Your complaint and law suggestions were still generated.
                  </p>
                  <a
                    href="https://aistudio.google.com/app/apikey"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 text-sm text-amber-300 hover:text-amber-200 underline underline-offset-2 transition-colors"
                  >
                    Get a new free API key at Google AI Studio →
                  </a>
                </>
              ) : (
                <>
                  <p className="text-amber-300 font-semibold">Per-Minute Rate Limit Hit</p>
                  <p className="text-amber-400/70 text-sm mt-1">
                    The free tier allows <span className="font-medium text-amber-300">15 requests per minute</span>.
                    Wait a moment and try again — your complaint was generated without AI analysis this time.
                  </p>
                </>
              )}
              <div className="flex flex-wrap gap-3 mt-3">
                <span className="text-amber-400/60 text-xs flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Complaint letter generated
                </span>
                <span className="text-amber-400/60 text-xs flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Law suggestions included
                </span>
              </div>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* ── Form Column ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-white/10 p-6 sm:p-8 shadow-2xl shadow-black/40">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
                  <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-white">Enter Your Complaint Details</h2>
              </div>
              <ComplaintForm key={user?.id || 'guest'} onSubmit={handleSubmit} isLoading={isLoading} />

              {complaintResult && (
                <button
                  onClick={handleReset}
                  className="mt-6 w-full py-3 px-4 rounded-xl border-2 border-white/10 text-gray-400 font-semibold hover:bg-white/5 hover:border-white/20 hover:text-white transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Create Another Complaint
                </button>
              )}
            </div>
          </motion.div>

          {/* ── Results Column ── */}
          <div className="lg:col-span-7 space-y-6">
            {complaintResult && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <ComplaintPreview
                  complaintText={complaintResult.complaintText}
                  onDownloadPDF={handleDownloadPDF}
                  isLoading={isLoading}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <LawSuggestionList suggestedLaws={complaintResult.suggestedLaws} />
                  <NextStepsCard nextSteps={complaintResult.nextSteps} />
                </div>
                <AiInsightsPanel aiInsights={complaintResult.aiAnalysis} />
              </motion.div>
            )}

            {!complaintResult && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-gray-900/80 backdrop-blur-sm rounded-2xl border border-white/10 p-8 sm:p-12 text-center shadow-2xl shadow-black/40"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-indigo-600/20 to-purple-600/10 border border-indigo-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  Your Generated Complaint Will Appear Here
                </h3>
                <p className="text-white/40 text-lg max-w-md mx-auto">
                  Fill out the form to generate a professional complaint letter with AI-powered legal recommendations.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <span className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-sm font-medium">Free to Use</span>
                  <span className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-sm font-medium">Instant Results</span>
                  <span className="px-4 py-2 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-full text-sm font-medium">PDF Download</span>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ComplaintFormPage;
