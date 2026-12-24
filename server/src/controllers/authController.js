import User from '../models/User.js';
import { signToken } from '../middleware/auth.js';

export async function register(req, res, next) {
  try {
    const { name, email, password, wellnessGoal } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required.',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.',
      });
    }

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.',
      });
    }

    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      wellnessGoal: wellnessGoal?.trim() || '',
    });

    const token = signToken(user._id);

    res.status(201).json({
      success: true,
      message: 'Welcome to Wellspring.',
      token,
      user: user.toSafeJSON(),
    });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required.',
      });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const token = signToken(user._id);

    res.status(200).json({
      success: true,
      message: 'Signed in successfully.',
      token,
      user: user.toSafeJSON(),
    });
  } catch (err) {
    next(err);
  }
}

export async function getMe(req, res) {
  res.status(200).json({
    success: true,
    user: req.user.toSafeJSON(),
  });
}

export async function updateMe(req, res, next) {
  try {
    const { name, wellnessGoal, emergencyContact } = req.body;

    if (name !== undefined) {
      const trimmed = String(name).trim();
      if (trimmed.length < 2) {
        return res.status(400).json({
          success: false,
          message: 'Name must be at least 2 characters.',
        });
      }
      req.user.name = trimmed;
    }

    if (wellnessGoal !== undefined) {
      req.user.wellnessGoal = String(wellnessGoal).trim().slice(0, 240);
    }

    if (emergencyContact !== undefined) {
      req.user.emergencyContact = String(emergencyContact).trim().slice(0, 160);
    }

    await req.user.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated.',
      user: req.user.toSafeJSON(),
    });
  } catch (err) {
    next(err);
  }
}
