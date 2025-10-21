// controllers/fileController.js

const prisma = require('../config/prismaPool');

async function createFileControl(req, res) {
  const user = req.user;
  const upload = req.file;
  console.log(upload);
  await prisma.file.create({
    data: {
      path: upload.path,
      //   originalname: uploadFile.originalname,
      filename: upload.filename,
      size: upload.size,
      owner: { connect: { id: user.id } },
    },
  });
  res.redirect('/');
}

module.exports = { createFileControl };
