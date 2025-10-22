// routes/fileRouter.js
const { Router } = require('express');
const multer = require('multer');
const { createFileControl } = require('../controllers/fileController');

const fileRouter = Router();

const upload = multer({ dest: './public/data/uploads/' });

fileRouter.post(
  '/upload/:id',
  upload.single('uploaded_file'),
  createFileControl
);

module.exports = fileRouter;
