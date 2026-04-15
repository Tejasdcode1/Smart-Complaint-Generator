/**
 * User Auth Middleware — verifies user JWT bearer token
 */

import jwt from 'jsonwebtoken';
import config from '../config/index.js';

const userAuthMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      error: { message: 'Access denied. Please log in.' }
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, config.userJwt.secret);
    if (decoded.role !== 'user') {
      return res.status(403).json({
        success: false,
        error: { message: 'User token required.' }
      });
    }
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({
      success: false,
      error: { message: 'Invalid or expired session. Please log in again.' }
    });
  }
};

export default userAuthMiddleware;
