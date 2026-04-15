/**
 * Persistent Complaint Store
 * Uses MongoDB via Mongoose for data persistence
 */

import Complaint from '../models/Complaint.js';

/**
 * Add a complaint to the store
 * @param {Object} data - Complaint data to store
 */
const addComplaint = async (data) => {
  try {
    const entry = new Complaint({
      complaintId: `CMP-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      userId: data.userId || null,
      name: data.name,
      email: data.email,
      company: data.company,
      issue: data.issue,
      amount: data.amount || 0,
      incidentDate: data.incidentDate || null,
      lawsDetected: data.suggestedLaws ? data.suggestedLaws.length : 0,
      suggestedLaws: data.suggestedLaws || [],
      aiAnalysis: data.aiAnalysis || null,
      hasAIAnalysis: !!data.aiAnalysis,
      complaintText: data.complaintText || ''
    });

    await entry.save();
    return entry;
  } catch (error) {
    console.error('[ComplaintStore] Error adding complaint:', error.message);
    throw error;
  }
};

/**
 * Get all complaints
 */
const getAllComplaints = async () => {
  try {
    return await Complaint.find().sort({ submittedAt: -1 });
  } catch (error) {
    console.error('[ComplaintStore] Error fetching all complaints:', error.message);
    return [];
  }
};

/**
 * Get dashboard stats
 */
const getStats = async () => {
  try {
    const total = await Complaint.countDocuments();
    const withAI = await Complaint.countDocuments({ hasAIAnalysis: true });
    
    const amountAggr = await Complaint.aggregate([
      { $group: { _id: null, totalAmount: { $sum: "$amount" } } }
    ]);
    const totalAmount = amountAggr.length > 0 ? amountAggr[0].totalAmount : 0;

    // Recent count (last 24 hours)
    const last24h = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const recentCount = await Complaint.countDocuments({ submittedAt: { $gte: last24h } });

    // Top companies
    const topCompaniesAggr = await Complaint.aggregate([
      { $group: { _id: "$company", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
      { $project: { name: "$_id", count: 1, _id: 0 } }
    ]);

    // Top laws (this might be more complex if suggestedLaws is array)
    // For simplicity, just get top laws from Rule-based suggestedLaws
    const topLawsAggr = await Complaint.aggregate([
      { $unwind: "$suggestedLaws" },
      { $group: { _id: "$suggestedLaws", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
      { $project: { name: "$_id", count: 1, _id: 0 } }
    ]);

    return {
      total,
      withAI,
      totalAmount,
      topCompanies: topCompaniesAggr,
      topLaws: topLawsAggr,
      recentCount
    };
  } catch (error) {
    console.error('[ComplaintStore] Error fetching stats:', error.message);
    return {
      total: 0,
      withAI: 0,
      totalAmount: 0,
      topCompanies: [],
      topLaws: [],
      recentCount: 0
    };
  }
};

/**
 * Get complaints by user ID
 */
const getComplaintsByUser = async (userId) => {
  if (!userId) return [];
  try {
    return await Complaint.find({ userId: userId }).sort({ submittedAt: -1 });
  } catch (error) {
    console.error('[ComplaintStore] Error fetching user complaints:', error.message);
    return [];
  }
};

/**
 * Delete a complaint by ID
 */
const deleteComplaint = async (id) => {
  try {
    return await Complaint.findByIdAndDelete(id);
  } catch (error) {
    console.error('[ComplaintStore] Error deleting complaint:', error.message);
    throw error;
  }
};

/**
 * Update a complaint by ID
 */
const updateComplaint = async (id, updateData) => {
  try {
    return await Complaint.findByIdAndUpdate(id, updateData, { new: true });
  } catch (error) {
    console.error('[ComplaintStore] Error updating complaint:', error.message);
    throw error;
  }
};

export { addComplaint, getAllComplaints, getStats, getComplaintsByUser, deleteComplaint, updateComplaint };
