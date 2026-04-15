/**
 * Auth Controller — handles login endpoint
 */

import { login } from '../services/authService.js';

const loginHandler = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      error: { message: 'Username and password are required.' }
    });
  }

  try {
    const result = login(username, password);
    return res.status(200).json({ success: true, data: result });
  } catch (err) {
    return res.status(401).json({
      success: false,
      error: { message: err.message || 'Invalid credentials.' }
    });
  }
};

const verifyHandler = (req, res) => {
  // authMiddleware already validated the token; just confirm identity
  return res.status(200).json({
    success: true,
    data: { username: req.admin.username, role: req.admin.role }
  });
};

export { loginHandler, verifyHandler };
