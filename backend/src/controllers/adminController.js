/**
 * Admin Controller — dashboard data endpoints
 */

import { getAllComplaints, getStats, deleteComplaint, updateComplaint } from '../services/complaintStore.js';

const listComplaintsHandler = async (req, res) => {
  const complaints = await getAllComplaints();
  return res.status(200).json({ success: true, data: complaints });
};

const statsHandler = async (req, res) => {
  const stats = await getStats();
  return res.status(200).json({ success: true, data: stats });
};

const deleteComplaintHandler = async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await deleteComplaint(id);
    if (!deleted) return res.status(404).json({ success: false, error: { message: 'Complaint not found.' } });
    return res.status(200).json({ success: true, message: 'Complaint deleted successfully.' });
  } catch (error) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};

const updateComplaintHandler = async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;
  try {
    const updated = await updateComplaint(id, updateData);
    if (!updated) return res.status(404).json({ success: false, error: { message: 'Complaint not found.' } });
    return res.status(200).json({ success: true, data: updated, message: 'Complaint updated successfully.' });
  } catch (error) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export { listComplaintsHandler, statsHandler, deleteComplaintHandler, updateComplaintHandler };
