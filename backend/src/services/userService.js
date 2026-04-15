/**
 * User Service — register, login, profile logic
 */

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import config from '../config/index.js';
import mongoose from 'mongoose';

const isDBConnected = () => mongoose.connection.readyState === 1;

/**
 * Register a new user
 */
const registerUser = async ({ name, email, password }) => {
  if (!isDBConnected()) {
    const err = new Error('Database not connected. Please configure MONGODB_URI.');
    err.statusCode = 503;
    throw err;
  }

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    const err = new Error('An account with this email already exists.');
    err.statusCode = 409;
    throw err;
  }

  const salt = await bcrypt.genSalt(12);
  const hashed = await bcrypt.hash(password, salt);

  const user = await User.create({ name, email, password: hashed });

  const token = jwt.sign(
    { id: user._id, email: user.email, role: 'user' },
    config.userJwt.secret,
    { expiresIn: config.userJwt.expiresIn }
  );

  return { user, token };
};

/**
 * Login an existing user
 */
const loginUser = async ({ email, password }) => {
  if (!isDBConnected()) {
    const err = new Error('Database not connected. Please configure MONGODB_URI.');
    err.statusCode = 503;
    throw err;
  }

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user) {
    const err = new Error('Invalid email or password.');
    err.statusCode = 401;
    throw err;
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    const err = new Error('Invalid email or password.');
    err.statusCode = 401;
    throw err;
  }

  const token = jwt.sign(
    { id: user._id, email: user.email, role: 'user' },
    config.userJwt.secret,
    { expiresIn: config.userJwt.expiresIn }
  );

  return { user, token };
};

/**
 * Get user by ID from token
 */
const getUserById = async (id) => {
  if (!isDBConnected()) {
    const err = new Error('Database not connected.');
    err.statusCode = 503;
    throw err;
  }
  return await User.findById(id);
};

/**
 * Increment user's complaints count
 */
const incrementComplaintCount = async (userId) => {
  if (!isDBConnected() || !userId) return;
  await User.findByIdAndUpdate(userId, { $inc: { complaintsCount: 1 } });
};

export { registerUser, loginUser, getUserById, incrementComplaintCount };
