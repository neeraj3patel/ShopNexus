import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt.js';

const refreshTokens = new Set(); // In production, use DB or Redis

export const createTokens = (user) => {
  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);
  refreshTokens.add(refreshToken);
  return { accessToken, refreshToken };
};

export const validateRefreshToken = (token) => {
  if (!refreshTokens.has(token)) return false;
  try {
    return verifyRefreshToken(token);
  } catch {
    return false;
  }
};

export const rotateRefreshToken = (oldToken, user) => {
  refreshTokens.delete(oldToken);
  const newRefreshToken = generateRefreshToken(user);
  refreshTokens.add(newRefreshToken);
  return newRefreshToken;
};

export const invalidateRefreshToken = (token) => {
  refreshTokens.delete(token);
};
