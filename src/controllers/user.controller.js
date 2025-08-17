const User = require('../models/User');
const { validationResult } = require('express-validator');

// Helper to handle validator results
function handleValidation(req) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const err = new Error('Invalid input');
    err.status = 400;
    err.details = errors.array();
    throw err;
  }
}

// POST /users
async function createUser(req, res) {
  handleValidation(req);

  const { name, email, password, role, encryptionKeyRef } = req.body;
  const user = await User.create({ name, email, password, role, encryptionKeyRef });
  res.status(201).json(user);
}

// GET /users?page=&limit=&q=
async function listUsers(req, res) {
  const page = Math.max(parseInt(req.query.page || '1', 10), 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit || '10', 10), 1), 100);
  const skip = (page - 1) * limit;
  const q = (req.query.q || '').trim();

  const filter = q
    ? { $or: [{ name: new RegExp(q, 'i') }, { email: new RegExp(q, 'i') }] }
    : {};

  const [items, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments(filter)
  ]);

  res.json({ page, limit, total, items });
}

// GET /users/:id
async function getUser(req, res) {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
}

// PUT /users/:id  (no password update here)
async function updateUser(req, res) {
  handleValidation(req);

  const { name, email, role, encryptionKeyRef } = req.body;
  const updates = { name, email, role, encryptionKeyRef };
  Object.keys(updates).forEach((k) => updates[k] === undefined && delete updates[k]);

  const user = await User.findByIdAndUpdate(
    req.params.id,
    updates,
    { new: true, runValidators: true }
  );
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
}

// PATCH /users/:id/password  (separate endpoint to ensure hashing)
async function updatePassword(req, res) {
  handleValidation(req);

  const { password } = req.body;
  const user = await User.findById(req.params.id).select('+password');
  if (!user) return res.status(404).json({ message: 'User not found' });

  user.password = password; // triggers pre-save hashing
  await user.save();
  res.json({ message: 'Password updated' });
}

// DELETE /users/:id
async function deleteUser(req, res) {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.status(204).send();
}

module.exports = {
  createUser,
  listUsers,
  getUser,
  updateUser,
  updatePassword,
  deleteUser
};
