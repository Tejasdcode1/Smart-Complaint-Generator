/**
 * User Controller — register, login, profile, my complaints
 */

import {
  registerUser,
  loginUser,
  getUserById
} from '../services/userService.js';
import { getComplaintsByUser } from '../services/complaintStore.js';
import Complaint from '../models/Complaint.js';

// POST /api/users/register
const registerHandler = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      error: { message: 'Name, email and password are required.' }
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      error: { message: 'Password must be at least 6 characters.' }
    });
  }

  try {
    const { user, token } = await registerUser({ name, email, password });
    return res.status(201).json({ success: true, data: { user, token } });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      success: false,
      error: { message: err.message }
    });
  }
};

// POST /api/users/login
const loginHandler = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      error: { message: 'Email and password are required.' }
    });
  }

  try {
    const { user, token } = await loginUser({ email, password });
    return res.status(200).json({ success: true, data: { user, token } });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      success: false,
      error: { message: err.message }
    });
  }
};

// GET /api/users/me  (protected)
const getMeHandler = async (req, res) => {
  try {
    const user = await getUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, error: { message: 'User not found.' } });
    }
    return res.status(200).json({ success: true, data: { user } });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      success: false,
      error: { message: err.message }
    });
  }
};

// GET /api/users/my-complaints  (protected)
const myComplaintsHandler = async (req, res) => {
  try {
    const complaints = await getComplaintsByUser(req.user.id);
    return res.status(200).json({ success: true, data: complaints });
  } catch (err) {
    return res.status(500).json({ success: false, error: { message: err.message } });
  }
};

// DELETE /api/users/complaints/:id (protected)
const deleteMyComplaintHandler = async (req, res) => {
  const { id } = req.params;
  try {
    const complaint = await Complaint.findOne({ _id: id, userId: req.user.id });
    if (!complaint) {
      return res.status(404).json({ success: false, error: { message: 'Complaint not found or unauthorized.' } });
    }
    await Complaint.findByIdAndDelete(id);
    return res.status(200).json({ success: true, message: 'Complaint deleted successfully.' });
  } catch (error) {
    return res.status(500).json({ success: false, error: { message: error.message } });
  }
};

export { registerHandler, loginHandler, getMeHandler, myComplaintsHandler, deleteMyComplaintHandler };
