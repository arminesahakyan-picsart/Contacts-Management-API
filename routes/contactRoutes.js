const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  getContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact
} = require('../controllers/contactController');
const { protect } = require('../middleware/auth');

// Validation rules
const contactValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ max: 50 })
    .withMessage('Name cannot exceed 50 characters'),
  body('email')
    .optional()
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('phone')
    .optional()
    .trim(),
  body('address')
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage('Address cannot exceed 200 characters')
];

// All routes are protected (require authentication)
router.use(protect);

// Routes
router.route('/')
  .get(getContacts)
  .post(contactValidation, createContact);

router.route('/:id')
  .get(getContact)
  .put(contactValidation, updateContact)
  .delete(deleteContact);

module.exports = router;
