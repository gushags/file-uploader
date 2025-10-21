const { body } = require('express-validator');

const validateNewFolder = [
  body('folder')
    .notEmpty()
    .matches(/^[A-Za-z0-9 _-]+$/)
    .withMessage(
      'Only letters, numbers, underscore, and dashes are allowed in folder names'
    ),
];

module.exports = { validateNewFolder };
