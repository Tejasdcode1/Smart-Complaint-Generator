import dotenv from 'dotenv';

dotenv.config();

const config = {
  port: process.env.PORT || 3001,
  nodeEnv: process.env.NODE_ENV || 'development',
  api: { prefix: '/api' },
  jwt: {
    secret: process.env.JWT_SECRET || 'fallback_dev_secret',
    expiresIn: '24h'
  },
  userJwt: {
    secret: process.env.USER_JWT_SECRET || 'user_fallback_dev_secret',
    expiresIn: '7d'
  },
  admin: {
    username: process.env.ADMIN_USERNAME || 'admin',
    password: process.env.ADMIN_PASSWORD || 'admin123'
  },
  gemini: {
    apiKey: process.env.GEMINI_API_KEY || null,
    model:    process.env.GEMINI_MODEL    || 'gemini-2.0-flash',
    fallback: process.env.GEMINI_FALLBACK || 'gemini-1.5-flash'
  },
  mongodb: {
    uri: process.env.MONGODB_URI || null
  }
};

export default config;
