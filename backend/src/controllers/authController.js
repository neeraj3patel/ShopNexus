import User from '../models/User.js';
import { createTokens, validateRefreshToken, rotateRefreshToken, invalidateRefreshToken } from '../services/tokenService.js';

export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const user = await User.create({ name, email, password });
    const { accessToken, refreshToken } = createTokens(user);
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(201).json({ accessToken, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const { accessToken, refreshToken } = createTokens(user);
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(200).json({ accessToken, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    next(err);
  }
};

export const logout = (req, res, next) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (refreshToken) invalidateRefreshToken(refreshToken);
    res.clearCookie('refreshToken');
    res.status(200).json({ message: 'Logged out' });
  } catch (err) {
    next(err);
  }
};

export const refreshToken = (req, res, next) => {
  try {
    const oldToken = req.cookies.refreshToken;
    if (!oldToken || !validateRefreshToken(oldToken)) {
      return res.status(401).json({ message: 'Invalid refresh token' });
    }
    const user = User.findById(req.user.id);
    const newRefreshToken = rotateRefreshToken(oldToken, user);
    res.cookie('refreshToken', newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    const accessToken = createTokens(user).accessToken;
    res.status(200).json({ accessToken });
  } catch (err) {
    next(err);
  }
};
