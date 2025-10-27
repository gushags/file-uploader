// routes/fileRouter.js
const { Router } = require('express');
const multer = require('multer');
const {
  createFileControl,
  updateFileControl,
  deleteFileControl,
  downloadFileControl,
} = require('../controllers/fileController');

const fileRouter = Router();

// const upload = multer({ dest: './public/data/uploads/' });
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

/**
 * GET routes
 */

fileRouter.get('/download/:id', downloadFileControl);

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
