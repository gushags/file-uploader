// routes/fileRouter.js
const { Router } = require('express');
const multer = require('multer');

const fileRouter = Router();

const upload = multer({ dest: './public/data/uploads/' });
fileRouter.post('/upload', upload.single('uploaded_file'), function (req, res) {
  // req.file is the name of your file in the form above, here 'uploaded_file'
  // req.body will hold the text fields, if there were any
  console.log(req.file, req.body);
});

module.exports = fileRouter;
