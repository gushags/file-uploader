// validators/userValidators.js

const { body } = require('express-validator');
const bcrypt = require('bcrypt');
const prisma = require('../config/prismaPool');

const validateNewUser = [
  body('firstname')
    .trim()
    .notEmpty()
    .withMessage('First name is required')
    .isAlpha()
    .withMessage('Only letters are allowed in names'),
  body('lastname')
    .trim()
    .notEmpty()
    .withMessage('Last name is required')
    .isAlpha()
    .withMessage('Only letters are allowed in names'),
  body('email')
    .isEmail()
    .withMessage('Valid email required')
    .custom(async (value) => {
      const user = await prisma.user.findUnique({ where: { username: value } });
      if (user) {
        throw new Error('E-mail already in use');
      }
    }),
  body('password')
    .isLength({ min: 5 })
    .withMessage('Password must be at least 5 characters'),
  body('password-confirm')
    .custom((value, { req }) => {
      return value === req.body.password;
    })
    .withMessage('Passwords must match'),
];

async function validatePassword(user, password) {
  return bcrypt.compare(password, user.hashed_pwd);
}

module.exports = { validateNewUser, validatePassword };
