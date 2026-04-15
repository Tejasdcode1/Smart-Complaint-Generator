import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import {
  getAdvocateRules,
  createAdvocateRule,
  updateAdvocateRule,
  deleteAdvocateRule
} from '../services/advocateService';

const AdminAdvocateRulesPage = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    category: '',
    title: '',
    description: '',
    points: ['', '', ''],
    priority: 'Medium'
  });

  useEffect(() => {
    loadRules();
  }, []);

  const loadRules = async () => {
    try {
      const data = await getAdvocateRules();
      setRules(data || []);
    } catch (error) {
      console.error('Error loading rules:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateAdvocateRule(editingId, formData, token);
      } else {
        await createAdvocateRule(formData, token);
      }
      resetForm();
      loadRules();
    } catch (error) {
      console.error('Error saving rule:', error);
      alert('Error saving rule. Please try again.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this rule?')) {
      try {
        await deleteAdvocateRule(id, token);
        loadRules();
      } catch (error) {
        console.error('Error deleting rule:', error);
        alert('Error deleting rule. Please try again.');
      }
    }
  };

  const handleEdit = (rule) => {
    setFormData(rule);
    setEditingId(rule.id);
    setIsCreating(true);
  };

  const resetForm = () => {
    setFormData({
      category: '',
      title: '',
      description: '',
      points: ['', '', ''],
      priority: 'Medium'
    });
    setEditingId(null);
    setIsCreating(false);
  };

  const handlePointChange = (index, value) => {
    const newPoints = [...formData.points];
    newPoints[index] = value;
    setFormData({ ...formData, points: newPoints });
  };

  const addPointField = () => {
    setFormData({
      ...formData,
      points: [...formData.points, '']
    });
  };

  const removePointField = (index) => {
    const newPoints = formData.points.filter((_, i) => i !== index);
    setFormData({ ...formData, points: newPoints });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <p>Loading advocate rules...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 sm:mb-8">
          <button
            onClick={() => navigate('/admin')}
            className="text-indigo-400 hover:text-indigo-300 text-sm font-medium mb-4"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">Manage Advocate Rules</h1>
          <p className="text-white/60 text-sm sm:text-base mt-2">Create, edit, and manage professional conduct rules</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-1 bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 h-fit sticky top-20"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">
              {editingId ? 'Edit Rule' : 'Create New Rule'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-white/70 mb-2">Category</label>
                <input
                  type="text"
                  placeholder="e.g., Professional Conduct"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 sm:px-4 py-2 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500/50 transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-white/70 mb-2">Title</label>
                <input
                  type="text"
                  placeholder="Rule title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 sm:px-4 py-2 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500/50 transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-white/70 mb-2">Description</label>
                <textarea
                  placeholder="Rule description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 sm:px-4 py-2 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500/50 transition-colors h-24"
                  required
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-white/70 mb-2">Priority</label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 sm:px-4 py-2 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500/50 transition-colors"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs sm:text-sm font-semibold text-white/70">Key Points</label>
                  <button
                    type="button"
                    onClick={addPointField}
                    className="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
                  >
                    + Add Point
                  </button>
                </div>
                <div className="space-y-2">
                  {formData.points.map((point, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        type="text"
                        placeholder={`Point ${idx + 1}`}
                        value={point}
                        onChange={(e) => handlePointChange(idx, e.target.value)}
                        className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-indigo-500/50 transition-colors"
                      />
                      {formData.points.length > 3 && (
                        <button
                          type="button"
                          onClick={() => removePointField(idx)}
                          className="text-red-400 hover:text-red-300 font-semibold"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-2 sm:pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold py-2 text-xs sm:text-sm transition-colors"
                >
                  {editingId ? 'Update' : 'Create'} Rule
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex-1 bg-white/5 hover:bg-white/10 text-white rounded-lg font-semibold py-2 text-xs sm:text-sm transition-colors border border-white/10"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </motion.div>

          {/* Rules List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">All Rules ({rules.length})</h2>

            {rules.length === 0 ? (
              <div className="text-center py-12 sm:py-16 bg-white/5 border border-white/10 rounded-2xl">
                <p className="text-white/60">No advocate rules created yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {rules.map((rule) => (
                  <motion.div
                    key={rule.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-6 hover:border-indigo-500/30 transition-all"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <p className="text-indigo-300 text-xs sm:text-sm font-semibold mb-1">{rule.category}</p>
                        <h3 className="text-base sm:text-lg font-bold text-white mb-2 break-words">{rule.title}</h3>
                        <p className="text-white/60 text-xs sm:text-sm mb-3 line-clamp-2">{rule.description}</p>
                        <div className="flex flex-wrap gap-2">
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${
                            rule.priority === 'High' ? 'bg-red-500/10 text-red-300' :
                            rule.priority === 'Medium' ? 'bg-amber-500/10 text-amber-300' :
                            'bg-blue-500/10 text-blue-300'
                          }`}>
                            {rule.priority} Priority
                          </span>
                          <span className="text-white/40 text-xs">
                            {rule.points?.length || 0} points
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-2 flex-shrink-0">
                        <button
                          onClick={() => handleEdit(rule)}
                          className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs sm:text-sm font-semibold transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(rule.id)}
                          className="px-3 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-300 rounded-lg text-xs sm:text-sm font-semibold transition-colors border border-red-500/20"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminAdvocateRulesPage;
