const express = require('express');
const { body, param } = require('express-validator');
const {
  createUser, listUsers, getUser, updateUser, updatePassword, deleteUser
} = require('../controllers/user.controller');

const router = express.Router();

// Validators
const idVal = [param('id').isMongoId().withMessage('Invalid user id')];
const createVal = [
  body('name').isString().isLength({ min: 2 }),
  body('email').isEmail(),
  body('password').isString().isLength({ min: 8 }),
  body('role').optional().isIn(['user', 'admin']),
  body('encryptionKeyRef').optional().isString()
];
const updateVal = [
  body('name').optional().isString().isLength({ min: 2 }),
  body('email').optional().isEmail(),
  body('role').optional().isIn(['user', 'admin']),
  body('encryptionKeyRef').optional().isString()
];
const passwordVal = [
  body('password').isString().isLength({ min: 8 })
];

// Routes
router.post('/', createVal, createUser);
router.get('/', listUsers);
router.get('/:id', idVal, getUser);
router.put('/:id', idVal.concat(updateVal), updateUser);
router.patch('/:id/password', idVal.concat(passwordVal), updatePassword);
router.delete('/:id', idVal, deleteUser);

module.exports = router;
