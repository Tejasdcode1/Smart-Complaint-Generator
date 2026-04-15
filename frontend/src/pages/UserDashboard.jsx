import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useUserAuth } from '../hooks/useUserAuth';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const API_BASE = 'http://localhost:3001/api';

const StatCard = ({ icon, label, value, color }) => (
  <motion.div
    whileHover={{ y: -4 }}
    className="bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:border-white/20 transition-all"
  >
    <div className="flex items-center justify-between mb-2 sm:mb-3">
      <span className="text-xl sm:text-2xl">{icon}</span>
      <div className={`w-2 h-2 rounded-full ${color}`} />
    </div>
    <p className="text-xl sm:text-3xl font-black text-white mb-1 truncate">{value}</p>
    <p className="text-white/50 text-xs sm:text-sm leading-tight">{label}</p>
  </motion.div>
);

const LegalStrength = ({ strength }) => {
  const map = {
    Strong: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    Moderate: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    Weak: 'text-red-400 bg-red-500/10 border-red-500/20',
  };
  return strength
    ? <span className={`px-2 py-0.5 text-xs font-semibold rounded-full border ${map[strength] || 'text-white/40 bg-white/5 border-white/10'}`}>{strength}</span>
    : null;
};

const UserDashboard = () => {
  const { user, token, isLoggedIn, logout, getAuthHeader } = useUserAuth();
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!isLoggedIn) navigate('/login', { replace: true });
  }, [isLoggedIn, navigate]);

  const loadComplaints = useCallback(async () => {
    if (!token) return;
    setIsLoading(true); setError(null);
    try {
      const res = await axios.get(`${API_BASE}/users/my-complaints`, { headers: getAuthHeader() });
      setComplaints(res.data.data || []);
    } catch (err) {
      if (err.response?.status === 401) { logout(); navigate('/login'); }
      else setError('Failed to load your complaints.');
    } finally { setIsLoading(false); }
  }, [token, getAuthHeader, logout, navigate]);

  useEffect(() => { loadComplaints(); }, [loadComplaints]);

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this complaint?')) return;
    try {
      await axios.delete(`${API_BASE}/users/complaints/${id}`, { headers: getAuthHeader() });
      setComplaints(prev => prev.filter(c => c._id !== id && c.id !== id));
      if (selected && (selected.id === id || selected._id === id)) setSelected(null);
    } catch (err) {
      alert('Failed to delete complaint.');
    }
  };

  const filtered = complaints.filter(c =>
    !search || c.company?.toLowerCase().includes(search.toLowerCase()) || c.issue?.toLowerCase().includes(search.toLowerCase())
  );

  const totalLaws = complaints.reduce((s, c) => s + (c.lawsDetected || 0), 0);
  const withAI = complaints.filter(c => c.hasAIAnalysis).length;

  const avatarInitial = user?.name?.charAt(0).toUpperCase() || 'U';

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />

      {/* Glows */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-700/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-700/6 rounded-full blur-3xl" />
      </div>

      <main className="relative max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 pt-20 sm:pt-24 pb-12 sm:pb-16">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-8 sm:mb-10"
        >
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <div className="flex-shrink-0 w-12 sm:w-14 h-12 sm:h-14 rounded-lg sm:rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl sm:text-2xl font-black shadow-lg shadow-indigo-500/30">
              {avatarInitial}
            </div>
            <div className="min-w-0">
              <p className="text-white/50 text-xs sm:text-sm">Welcome back,</p>
              <h1 className="text-lg sm:text-2xl font-black text-white truncate">{user?.name || 'User'}</h1>
              <p className="text-indigo-400 text-xs truncate">{user?.email}</p>
            </div>
          </div>
          <Link
            to="/complaint"
            className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base shadow-lg shadow-indigo-500/20 transition-all hover:-translate-y-0.5 flex-shrink-0 whitespace-nowrap"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 mb-8 sm:mb-10"
        >
          <StatCard icon="📋" label="Total Complaints" value={complaints.length} color="bg-indigo-400" />
          <StatCard icon="⚖️" label="Laws Detected" value={totalLaws} color="bg-purple-400" />
          <StatCard icon="🤖" label="AI Analyzed" value={withAI} color="bg-emerald-400" />
          <StatCard icon="💰" label="Total Amount" value={`₹${complaints.reduce((s, c) => s + (c.amount || 0), 0).toLocaleString()}`} color="bg-amber-400" />
        </motion.div>

        {/* Complaints Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-5">
            <h2 className="text-lg sm:text-xl font-bold text-white">My Complaints</h2>
            <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text" value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search…"
                  className="w-full bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-lg sm:rounded-xl pl-9 pr-3 sm:px-4 py-2 text-xs sm:text-sm focus:outline-none focus:border-indigo-500 transition-all"
                />
              </div>
              <button onClick={loadComplaints} className="px-3 sm:px-4 py-2 bg-white/5 border border-white/10 text-indigo-300 rounded-lg sm:rounded-xl text-xs sm:text-sm hover:bg-white/10 transition-all flex-shrink-0">
                ↻
              </button>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl overflow-hidden">
            {isLoading ? (
              <div className="p-12 text-center">
                <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <p className="text-indigo-300 text-sm">Loading your complaints…</p>
              </div>
            ) : error ? (
              <div className="p-8 text-center">
                <p className="text-red-400 text-sm">{error}</p>
                <p className="text-white/30 text-xs mt-2">Make sure the backend is running at localhost:3001</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-indigo-400/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p className="text-white/50 mb-4">
                  {search ? 'No complaints match your search.' : "You haven't filed any complaints yet."}
                </p>
                {!search && (
                  <Link to="/complaint" className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-500 transition-all inline-block">
                    File Your First Complaint →
                  </Link>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      {['Company', 'Issue', 'Laws', 'Amount', 'Date', ''].map(h => (
                        <th key={h} className="text-left px-5 py-4 text-xs font-semibold text-indigo-300 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filtered.map(c => (
                      <tr key={c._id} onClick={() => setSelected(c)} className="hover:bg-white/5 cursor-pointer transition-colors">
                        <td className="px-5 py-4">
                          <span className="px-2.5 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 rounded-lg text-xs font-medium">{c.company}</span>
                        </td>
                        <td className="px-5 py-4 max-w-[200px]">
                          <p className="text-white/70 text-xs truncate">{c.issue}</p>
                        </td>
                        <td className="px-5 py-4 text-purple-300 font-semibold">{c.lawsDetected}</td>
                        <td className="px-5 py-4">
                          {c.amount > 0 ? <span className="text-amber-300">₹{c.amount.toLocaleString()}</span> : <span className="text-white/30">—</span>}
                        </td>
                        <td className="px-5 py-4 text-xs text-white/50 whitespace-nowrap">
                          {new Date(c.submittedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </td>
                        <td className="px-5 py-4 flex gap-2 justify-end">
                          <button onClick={(e) => handleDelete(e, c._id || c.id)} className="text-red-400/70 hover:text-red-400 transition-colors" title="Delete">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          <p className="text-xs text-white/30 text-right mt-2">Showing {filtered.length} of {complaints.length}</p>
        </motion.div>
      </main>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={e => e.target === e.currentTarget && setSelected(null)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-900 border border-white/10 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="sticky top-0 bg-gray-900 border-b border-white/10 px-6 py-5 flex justify-between rounded-t-3xl">
              <div>
                <h2 className="text-lg font-bold text-white">{selected.company}</h2>
                <p className="text-xs text-indigo-400 font-mono">{selected.id}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-white/40 hover:text-white transition-all p-1 rounded-lg hover:bg-white/10">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><p className="text-indigo-300 text-xs mb-1">Date Filed</p><p className="text-white">{new Date(selected.submittedAt).toLocaleString('en-IN')}</p></div>
                <div><p className="text-indigo-300 text-xs mb-1">Amount</p><p className="text-amber-300 font-semibold">{selected.amount > 0 ? `₹${selected.amount.toLocaleString()}` : 'Not specified'}</p></div>
              </div>
              <div>
                <p className="text-indigo-300 text-xs mb-2 uppercase tracking-wider">Issue</p>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white/80">{selected.issue}</div>
              </div>
              {selected.suggestedLaws?.length > 0 && (
                <div>
                  <p className="text-purple-300 text-xs mb-3 uppercase tracking-wider">Applicable Laws ({selected.lawsDetected})</p>
                  <div className="space-y-2">
                    {selected.suggestedLaws.map((law, i) => {
                      // lawEngine returns plain strings; AI analysis returns objects
                      if (typeof law === 'string') {
                        const dashIdx = law.indexOf(' - ');
                        const title    = dashIdx !== -1 ? law.slice(0, dashIdx) : law;
                        const subtitle = dashIdx !== -1 ? law.slice(dashIdx + 3) : null;
                        return (
                          <div key={i} className="bg-purple-500/5 border border-purple-500/20 rounded-xl p-3">
                            <p className="text-purple-200 font-semibold text-sm">{title}</p>
                            {subtitle && <p className="text-purple-300/70 text-xs mt-0.5">{subtitle}</p>}
                          </div>
                        );
                      }
                      // Object shape (AI-enriched)
                      return (
                        <div key={i} className="bg-purple-500/5 border border-purple-500/20 rounded-xl p-3">
                          <p className="text-purple-200 font-semibold text-sm">{law.name || law.shortName || 'Unknown Law'}</p>
                          {law.section && <p className="text-purple-300/70 text-xs mt-0.5">§ {law.section}</p>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default UserDashboard;
