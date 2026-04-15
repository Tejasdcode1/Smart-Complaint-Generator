/**
 * Auth Service — login logic
 */

import jwt from 'jsonwebtoken';
import config from '../config/index.js';

/**
 * Validate credentials and return JWT token
 */
const login = (username, password) => {
  if (
    username !== config.admin.username ||
    password !== config.admin.password
  ) {
    const error = new Error('Invalid credentials');
    error.statusCode = 401;
    throw error;
  }

  const payload = { username, role: 'admin' };
  const token = jwt.sign(payload, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn
  });

  return { token, username, role: 'admin' };
};

export { login };
