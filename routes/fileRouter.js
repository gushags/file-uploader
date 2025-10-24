// routes/fileRouter.js
const { Router } = require('express');
const multer = require('multer');
const {
  createFileControl,
  updateFileControl,
  deleteFileControl,
} = require('../controllers/fileController');

const fileRouter = Router();

const upload = multer({ dest: './public/data/uploads/' });

/**
 *  POST routes
 */
fileRouter.post(
  '/upload/:id',
  upload.single('uploaded_file'),
  createFileControl
);
fileRouter.post('/update/file/:id', updateFileControl);

/**
 * DELETE routes
 */
fileRouter.delete('/delete/file/:id', deleteFileControl);

module.exports = fileRouter;
