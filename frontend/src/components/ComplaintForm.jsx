import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUserAuth } from '../hooks/useUserAuth';
import { useComplaint } from '../hooks/useComplaint';
import { 
  User, 
  Mail, 
  Building2, 
  MapPin, 
  Phone, 
  FileText, 
  Calendar, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  Sparkles,
  AlertCircle
} from 'lucide-react';

const ComplaintForm = ({ onSubmit, isLoading }) => {
  const { user, isLoggedIn } = useUserAuth();

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    company: '',
    opponentBranch: '',
    opponentContact: '',
    type: 'Product', // Product, Service, Legal, Other
    issue: '',
    amount: '',
    incidentDate: '',
    resolution: '',
    evidenceNotes: ''
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateStep = (step) => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = 'Name is required';
      if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Invalid email format';
      }
    } else if (step === 2) {
      if (!formData.company.trim()) newErrors.company = 'Company name is required';
    } else if (step === 3) {
      if (!formData.type) newErrors.type = 'Please select a type';
      if (!formData.issue.trim()) {
        newErrors.issue = 'Description is required';
      } else if (formData.issue.trim().length < 20) {
        newErrors.issue = 'Provide at least 20 characters';
      }
    } else if (step === 4) {
      if (!formData.resolution.trim()) newErrors.resolution = 'Resolution is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => setCurrentStep(prev => prev - 1);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateStep(4)) return;
    onSubmit({ ...formData, amount: formData.amount ? parseFloat(formData.amount) : 0 });
  };

  const inputBase = 'w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 bg-gray-900/50 text-white placeholder-gray-500 focus:outline-none';
  const inputNormal = `${inputBase} border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 hover:border-white/20`;
  const inputError = `${inputBase} border-red-500/50 focus:border-red-500 focus:ring-4 focus:ring-red-500/10 bg-red-500/5`;
  const inputLocked = `${inputBase} border-white/5 opacity-60 cursor-not-allowed bg-gray-950`;

  const getInputClass = (field) => {
    if (isLoggedIn && (field === 'name' || field === 'email')) return `${inputLocked} pl-12`;
    return `${touched[field] && errors[field] ? inputError : inputNormal} pl-12`;
  };

  const stepVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-between mb-8 px-2">
      {[1, 2, 3, 4].map((step) => (
        <div key={step} className="flex items-center">
          <div className={`
            w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300
            ${currentStep === step ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 
              currentStep > step ? 'bg-emerald-500 text-white' : 'bg-white/5 text-white/30 border border-white/10'}
          `}>
            {currentStep > step ? <CheckCircle2 size={18} /> : step}
          </div>
          {step < 4 && (
            <div className={`w-12 h-1 mx-2 rounded-full transition-all duration-300 ${currentStep > step ? 'bg-emerald-500' : 'bg-white/5'}`} />
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="relative">
      {renderStepIndicator()}

      <form onSubmit={handleSubmit} className="min-h-[400px]">
        <AnimatePresence mode="wait">
          {currentStep === 1 && (
            <motion.div key="step1" variants={stepVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-2">Personal Information</h3>
                <p className="text-white/40 text-sm">Tell us who is filing this complaint.</p>
              </div>

              <div className="grid grid-cols-1 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
                    <User size={14} className="text-indigo-400" /> Full Name
                  </label>
                  <div className="relative">
                    <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={getInputClass('name')}
                      placeholder="e.g. Rahul Sharma"
                      disabled={isLoading || (isLoggedIn && !!user?.name)}
                    />
                  </div>
                  {touched.name && errors.name && <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1"><AlertCircle size={12} /> {errors.name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
                    <Mail size={14} className="text-indigo-400" /> Email Address
                  </label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={getInputClass('email')}
                      placeholder="rahul@example.com"
                      disabled={isLoading || (isLoggedIn && !!user?.email)}
                    />
                  </div>
                  {touched.email && errors.email && <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1"><AlertCircle size={12} /> {errors.email}</p>}
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div key="step2" variants={stepVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-2">Opponent Details</h3>
                <p className="text-white/40 text-sm">Who are you complaining against?</p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
                    <Building2 size={14} className="text-indigo-400" /> Company Name
                  </label>
                  <div className="relative">
                    <Building2 size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className={getInputClass('company')}
                      placeholder="e.g. Amazon India, Zomato, etc."
                    />
                  </div>
                  {touched.company && errors.company && <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1"><AlertCircle size={12} /> {errors.company}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
                      <MapPin size={14} className="text-indigo-400" /> Branch/Location
                    </label>
                    <div className="relative">
                      <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                      <input
                        type="text"
                        name="opponentBranch"
                        value={formData.opponentBranch}
                        onChange={handleChange}
                        className={inputNormal + ' pl-12'}
                        placeholder="e.g. Mumbai Main Branch"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
                      <Phone size={14} className="text-indigo-400" /> Contact Info
                    </label>
                    <div className="relative">
                      <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                      <input
                        type="text"
                        name="opponentContact"
                        value={formData.opponentContact}
                        onChange={handleChange}
                        className={inputNormal + ' pl-12'}
                        placeholder="Email or Phone"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div key="step3" variants={stepVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-2">Incident Details</h3>
                <p className="text-white/40 text-sm">Tell us what happened in detail.</p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-2">Complaint Type</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {['Product', 'Service', 'Legal', 'Other'].map(type => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormData(p => ({ ...p, type }))}
                        className={`py-2 px-3 rounded-xl border-2 text-sm font-bold transition-all ${
                          formData.type === type ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-white/5 border-white/10 text-white/40 hover:border-white/20'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
                      <Calendar size={14} className="text-indigo-400" /> Incident Date
                    </label>
                    <div className="relative">
                      <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                      <input
                        type="date"
                        name="incidentDate"
                        value={formData.incidentDate}
                        onChange={handleChange}
                        className={inputNormal + ' pl-12 [color-scheme:dark]'}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
                      <Sparkles size={14} className="text-indigo-400" /> Amount Involved (₹)
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 font-bold">₹</span>
                      <input
                        type="number"
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                        className={inputNormal + ' pl-8'}
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-2 flex items-center gap-2">
                    <FileText size={14} className="text-indigo-400" /> Detailed Description
                  </label>
                  <textarea
                    name="issue"
                    rows={4}
                    value={formData.issue}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={(touched.issue && errors.issue ? inputError : inputNormal).replace('pl-12', 'px-4')}
                    placeholder="Provide a step-by-step account of what happened..."
                  />
                  <div className="mt-2 p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-xl">
                    <div className="flex items-start gap-2 text-[11px] text-indigo-300/70 leading-relaxed font-medium">
                      <div className="mt-0.5 p-0.5 bg-indigo-500/20 rounded-md">
                        <Sparkles size={10} className="text-indigo-400" />
                      </div>
                      <div>
                        <span className="text-indigo-300 font-bold block mb-0.5 uppercase tracking-wide">AI Tip:</span>
                        Include the order date, invoice number, exact product name, and the specific failure of service.
                      </div>
                    </div>
                  </div>
                  {touched.issue && errors.issue && <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1"><AlertCircle size={12} /> {errors.issue}</p>}
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 4 && (
            <motion.div key="step4" variants={stepVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-2">Desired Resolution</h3>
                <p className="text-white/40 text-sm">How would you like this problem to be solved?</p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-2">Your Expected Resolution</label>
                  <textarea
                    name="resolution"
                    rows={3}
                    value={formData.resolution}
                    onChange={handleChange}
                    className={inputNormal.replace('pl-12', 'px-4')}
                    placeholder="e.g. Full refund, replacement, apology, etc."
                  />
                  {touched.resolution && errors.resolution && <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1"><AlertCircle size={12} /> {errors.resolution}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-2">Evidence & Supporting Documents (Optional)</label>
                  <textarea
                    name="evidenceNotes"
                    rows={3}
                    value={formData.evidenceNotes}
                    onChange={handleChange}
                    className={inputNormal.replace('pl-12', 'px-4')}
                    placeholder="List invoices, transaction IDs, or photos you have as proof..."
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-4 mt-12 pt-8 border-t border-white/5">
          {currentStep > 1 && (
            <button
              type="button"
              onClick={handleBack}
              className="flex-1 py-4 rounded-2xl font-bold text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all flex items-center justify-center gap-2"
            >
              <ArrowLeft size={20} /> Back
            </button>
          )}

          {currentStep < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="flex-[2] py-4 rounded-2xl font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-2"
            >
              Next Step <ArrowRight size={20} />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isLoading}
              className="flex-[2] py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                    <Sparkles size={20} />
                  </motion.div>
                  Generating Case...
                </>
              ) : (
                <>
                  Generate Legal Complaint <Sparkles size={20} />
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ComplaintForm;
