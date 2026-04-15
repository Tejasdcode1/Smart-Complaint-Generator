import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { fetchComplaints, fetchStats, deleteComplaint, updateComplaint } from '../services/adminService';

const StatCard = ({ icon, label, value, sub, color }) => (
  <div className={`bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:bg-white/8 transition-all duration-200`}>
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-indigo-300 font-medium mb-1">{label}</p>
        <p className={`text-3xl font-bold ${color || 'text-white'}`}>{value}</p>
        {sub && <p className="text-xs text-white/40 mt-1">{sub}</p>}
      </div>
      <div className={`p-3 rounded-xl bg-white/5`}>{icon}</div>
    </div>
  </div>
);

const LegalStrengthBadge = ({ strength }) => {
  const map = {
    Strong: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    Moderate: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    Weak: 'bg-red-500/20 text-red-300 border-red-500/30'
  };
  return (
    <span className={`px-2 py-0.5 text-xs font-semibold rounded-full border ${map[strength] || 'bg-gray-500/20 text-gray-300 border-gray-500/30'}`}>
      {strength || 'N/A'}
    </span>
  );
};

const AdminDashboard = () => {
  const { token, admin, logout } = useAuth();
  const navigate = useNavigate();

  const [complaints, setComplaints] = useState([]);
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [tab, setTab] = useState('complaints');
  const [editIssue, setEditIssue] = useState('');

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [cRes, sRes] = await Promise.all([
        fetchComplaints(token),
        fetchStats(token)
      ]);
      setComplaints(cRes.data || []);
      setStats(sRes.data || {});
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        navigate('/login');
      } else {
        setError('Failed to load data from server.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [token, logout, navigate]);

  useEffect(() => { load(); }, [load]);

  const filtered = complaints.filter((c) =>
    !search ||
    c.company?.toLowerCase().includes(search.toLowerCase()) ||
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.issue?.toLowerCase().includes(search.toLowerCase())
  );

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this complaint?')) return;
    try {
      await deleteComplaint(token, id);
      setComplaints(prev => prev.filter(c => c._id !== id && c.id !== id));
      if (selected && (selected.id === id || selected._id === id)) setSelected(null);
    } catch (err) {
      alert('Failed to delete complaint.');
    }
  };

  const handleUpdate = async () => {
    try {
      const id = selected._id || selected.id;
      const res = await updateComplaint(token, id, { issue: editIssue });
      setComplaints(prev => prev.map(c => (c._id === id || c.id === id) ? res.data : c));
      setSelected(res.data);
      alert('Update successful');
    } catch (err) {
      alert('Update failed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-indigo-950 to-gray-900 text-white">
      {/* Ambient glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-700/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-700/10 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative border-b border-white/10 bg-white/5 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold text-white leading-tight">Admin Dashboard</h1>
              <p className="text-xs text-indigo-300">Smart Consumer Complaint Generator</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-sm text-indigo-300">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {admin?.username}
            </div>
            <a
              href="/"
              className="text-sm text-indigo-300 hover:text-white transition-colors hidden sm:block"
            >
              View App
            </a>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-sm bg-red-500/10 border border-red-500/20 text-red-300 rounded-xl hover:bg-red-500/20 transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-300 text-sm flex items-center gap-3">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            {error}
            <button onClick={() => setError(null)} className="ml-auto text-red-400 hover:text-white">✕</button>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-white/5 rounded-xl w-fit mb-8 border border-white/10">
          {[
            { id: 'complaints', label: 'Complaints', icon: '📋' },
            { id: 'stats', label: 'Analytics', icon: '📊' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                tab === t.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                  : 'text-indigo-300 hover:text-white'
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* Stats Cards */}
        {tab === 'stats' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                icon={<svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>}
                label="Total Complaints"
                value={isLoading ? '…' : (stats?.total ?? 0)}
                sub="All time"
                color="text-indigo-300"
              />
              <StatCard
                icon={<svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                label="Today"
                value={isLoading ? '…' : (stats?.recentCount ?? 0)}
                sub="Last 24 hours"
                color="text-emerald-300"
              />
              <StatCard
                icon={<svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-2" /></svg>}
                label="AI Analyzed"
                value={isLoading ? '…' : (stats?.withAI ?? 0)}
                sub="Gemini processed"
                color="text-purple-300"
              />
              <StatCard
                icon={<svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                label="Total Amount"
                value={isLoading ? '…' : `₹${(stats?.totalAmount ?? 0).toLocaleString()}`}
                sub="Claimed across complaints"
                color="text-amber-300"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Top Companies */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="text-sm font-semibold text-indigo-300 mb-4 uppercase tracking-wider">Top Complained Companies</h3>
                {isLoading ? (
                  <p className="text-white/40 text-sm">Loading…</p>
                ) : stats?.topCompanies?.length ? (
                  <div className="space-y-3">
                    {stats.topCompanies.map((c, i) => (
                      <div key={c.name} className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-300 text-xs flex items-center justify-center font-bold">{i + 1}</span>
                        <span className="flex-1 text-sm text-white truncate">{c.name}</span>
                        <span className="text-sm font-bold text-indigo-300">{c.count}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-white/30 text-sm">No data yet. Submit some complaints!</p>
                )}
              </div>

              {/* Top Laws */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="text-sm font-semibold text-purple-300 mb-4 uppercase tracking-wider">Most Applied Laws</h3>
                {isLoading ? (
                  <p className="text-white/40 text-sm">Loading…</p>
                ) : stats?.topLaws?.length ? (
                  <div className="space-y-3">
                    {stats.topLaws.map((l, i) => (
                      <div key={l.name} className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-300 text-xs flex items-center justify-center font-bold">{i + 1}</span>
                        <span className="flex-1 text-sm text-white truncate">{l.name}</span>
                        <span className="text-sm font-bold text-purple-300">{l.count}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-white/30 text-sm">No laws detected yet.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Complaints Table */}
        {tab === 'complaints' && (
          <div className="space-y-4">
            {/* Search & Refresh */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search by name, company or issue…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <button
                onClick={load}
                className="px-5 py-2.5 bg-indigo-600/30 border border-indigo-500/30 text-indigo-300 rounded-xl text-sm hover:bg-indigo-600/50 transition-all flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Refresh
              </button>
            </div>

            {/* Table */}
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              {isLoading ? (
                <div className="p-12 text-center">
                  <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                  <p className="text-indigo-300 text-sm">Loading complaints…</p>
                </div>
              ) : filtered.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-indigo-400/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <p className="text-white/50">{search ? 'No complaints match your search.' : 'No complaints submitted yet.'}</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left px-5 py-4 text-xs font-semibold text-indigo-300 uppercase tracking-wider">Complainant</th>
                        <th className="text-left px-5 py-4 text-xs font-semibold text-indigo-300 uppercase tracking-wider">Company</th>
                        <th className="text-left px-5 py-4 text-xs font-semibold text-indigo-300 uppercase tracking-wider hidden md:table-cell">Issue (preview)</th>
                        <th className="text-left px-5 py-4 text-xs font-semibold text-indigo-300 uppercase tracking-wider hidden lg:table-cell">Laws</th>
                        <th className="text-left px-5 py-4 text-xs font-semibold text-indigo-300 uppercase tracking-wider hidden lg:table-cell">Amount</th>
                        <th className="text-left px-5 py-4 text-xs font-semibold text-indigo-300 uppercase tracking-wider">Date</th>
                        <th className="px-5 py-4" />
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filtered.map((c) => (
                        <tr
                          key={c.id || c._id}
                          className="hover:bg-white/5 transition-colors cursor-pointer"
                          onClick={() => setSelected(c)}
                        >
                          <td className="px-5 py-4">
                            <div className="font-medium text-white">{c.name}</div>
                            <div className="text-xs text-indigo-400 truncate max-w-[140px]">{c.email}</div>
                          </td>
                          <td className="px-5 py-4">
                            <span className="px-2.5 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 rounded-lg text-xs font-medium whitespace-nowrap">
                              {c.company}
                            </span>
                          </td>
                          <td className="px-5 py-4 hidden md:table-cell">
                            <p className="text-white/70 text-xs max-w-[200px] truncate">{c.issue}</p>
                          </td>
                          <td className="px-5 py-4 hidden lg:table-cell">
                            <span className="text-purple-300 font-semibold">{c.lawsDetected}</span>
                          </td>
                          <td className="px-5 py-4 hidden lg:table-cell">
                            {c.amount > 0 ? (
                              <span className="text-amber-300 font-medium">₹{c.amount.toLocaleString()}</span>
                            ) : (
                              <span className="text-white/30">—</span>
                            )}
                          </td>
                          <td className="px-5 py-4 text-xs text-white/50 whitespace-nowrap">
                            {new Date(c.submittedAt).toLocaleDateString('en-IN', {
                              day: '2-digit', month: 'short', year: 'numeric'
                            })}
                          </td>
                          <td className="px-5 py-4 flex gap-2 justify-end">
                            <button onClick={(e) => { e.stopPropagation(); setEditIssue(c.issue); setSelected(c); }} className="text-indigo-400 hover:text-white transition-colors" title="View/Edit Details">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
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
            <p className="text-xs text-white/30 text-right">
              Showing {filtered.length} of {complaints.length} complaints
            </p>
          </div>
        )}
      </main>

      {/* Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => e.target === e.currentTarget && setSelected(null)}
        >
          <div className="bg-gray-900 border border-white/10 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-gray-900 border-b border-white/10 px-6 py-5 flex items-center justify-between rounded-t-3xl">
              <h2 className="text-lg font-bold text-white">Complaint Details</h2>
              <button onClick={() => setSelected(null)} className="text-white/40 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Meta */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><p className="text-indigo-300 text-xs mb-1">ID</p><p className="text-white font-mono text-xs">{selected.id}</p></div>
                <div><p className="text-indigo-300 text-xs mb-1">Submitted</p><p className="text-white">{new Date(selected.submittedAt).toLocaleString('en-IN')}</p></div>
                <div><p className="text-indigo-300 text-xs mb-1">Name</p><p className="text-white font-medium">{selected.name}</p></div>
                <div><p className="text-indigo-300 text-xs mb-1">Email</p><p className="text-white">{selected.email}</p></div>
                <div><p className="text-indigo-300 text-xs mb-1">Company</p><p className="text-white font-medium">{selected.company}</p></div>
                <div><p className="text-indigo-300 text-xs mb-1">Amount Claimed</p><p className="text-amber-300 font-semibold">{selected.amount > 0 ? `₹${selected.amount.toLocaleString()}` : 'Not specified'}</p></div>
              </div>

              {/* Issue */}
              <div>
                <p className="text-indigo-300 text-xs mb-2 uppercase tracking-wider">Issue Description</p>
                <textarea 
                  value={editIssue} 
                  onChange={(e) => setEditIssue(e.target.value)} 
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white/80 leading-relaxed focus:border-indigo-500 focus:outline-none"
                  rows={4}
                />
                {editIssue !== selected.issue && (
                  <button onClick={handleUpdate} className="mt-3 text-xs bg-indigo-600 px-4 py-2 rounded-lg text-white font-semibold hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/20">
                    Save Changes
                  </button>
                )}
              </div>

              {/* AI Analysis (New Section) */}
              {selected.aiAnalysis && (
                <div className="space-y-6 pt-4 border-t border-white/5">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-indigo-500/5 border border-indigo-500/20 rounded-2xl">
                      <p className="text-indigo-400 text-[10px] font-black uppercase mb-1">Legal Strength</p>
                      <LegalStrengthBadge strength={selected.aiAnalysis.legalStrength} />
                    </div>
                    <div className="p-4 bg-purple-500/5 border border-purple-500/20 rounded-2xl">
                      <p className="text-purple-400 text-[10px] font-black uppercase mb-1">Recommended Forum</p>
                      <p className="text-white text-sm font-bold truncate">{selected.aiAnalysis.forumToApproach || 'N/A'}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-indigo-300 text-xs mb-2 uppercase tracking-wider">AI Case Summary</p>
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white/70 italic">
                      {selected.aiAnalysis.summary}
                    </div>
                  </div>

                  {selected.aiAnalysis.applicableLaws?.length > 0 && (
                    <div>
                      <p className="text-indigo-400 text-xs mb-3 uppercase tracking-wider">AI Detected Laws ({selected.aiAnalysis.applicableLaws.length})</p>
                      <div className="space-y-3">
                        {selected.aiAnalysis.applicableLaws.map((law, i) => (
                          <div key={i} className="bg-indigo-500/5 border border-indigo-500/20 rounded-2xl p-4">
                            <div className="flex items-center justify-between mb-2">
                              <p className="text-indigo-200 font-bold text-sm">{law.name}</p>
                              <span className="px-2 py-0.5 bg-indigo-500/20 text-indigo-300 text-[10px] font-bold rounded-lg border border-indigo-500/30">
                                Section {law.section}
                              </span>
                            </div>
                            <p className="text-white/60 text-xs leading-relaxed">{law.relevance}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selected.aiAnalysis.recommendedActions?.length > 0 && (
                    <div>
                      <p className="text-emerald-400 text-xs mb-3 uppercase tracking-wider">Recommended Actions</p>
                      <div className="grid grid-cols-1 gap-2">
                        {selected.aiAnalysis.recommendedActions.map((action, i) => (
                          <div key={i} className="flex gap-3 p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-xl text-xs text-white/70">
                            <span className="text-emerald-400 font-bold">{i + 1}.</span>
                            {action}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Rule-based Laws (Fallback/Complementary) */}
              {selected.suggestedLaws?.length > 0 && (
                <div className="pt-4 border-t border-white/5">
                  <p className="text-purple-300 text-xs mb-3 uppercase tracking-wider">General Law Suggestions ({selected.suggestedLaws.length})</p>
                  <div className="flex flex-wrap gap-2">
                    {selected.suggestedLaws.map((law, i) => (
                      <span key={i} className="px-3 py-1.5 bg-purple-500/10 border border-purple-500/20 text-purple-200 rounded-xl text-xs font-medium">
                        {typeof law === 'string' ? law : (law.shortName || law.name)}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
