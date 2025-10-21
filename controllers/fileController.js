// controllers/fileController.js

const prisma = require('../config/prismaPool');

async function createFileControl(req, res) {
  const user = req.user;
  const upload = req.file;
  await prisma.file.create({
    data: {
      path: upload.path,
      ogName: upload.originalname,
      filename: upload.filename,
      size: upload.size,
      owner: { connect: { id: user.id } },
    },
  });
  res.redirect('/');
}

module.exports = { createFileControl };
