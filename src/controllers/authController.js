import bcrypt from 'bcryptjs';
import { body, validationResult } from 'express-validator';
import User from '../models/User.js';

export const validateRegister = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email required').normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 chars'),
];

export const validateLogin = [
  body('email').isEmail().withMessage('Valid email required').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

export async function getLogin(req, res) {
  res.render('auth/login', { title: 'Login' });
}

export async function postLogin(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).render('auth/login', { title: 'Login', errors: errors.array() });
  }
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).render('auth/login', { title: 'Login', errors: [{ msg: 'Invalid credentials' }] });
  }
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    return res.status(401).render('auth/login', { title: 'Login', errors: [{ msg: 'Invalid credentials' }] });
  }
  req.session.user = { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin };
  res.redirect('/');
}

export async function getRegister(req, res) {
  res.render('auth/register', { title: 'Register' });
}

export async function postRegister(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).render('auth/register', { title: 'Register', errors: errors.array() });
  }
  const { name, email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(422).render('auth/register', { title: 'Register', errors: [{ msg: 'Email already in use' }] });
  }
  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, passwordHash });
  req.session.user = { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin };
  res.redirect('/');
}

export async function postLogout(req, res) {
  req.session.destroy(() => {
    res.redirect('/');
  });
}

