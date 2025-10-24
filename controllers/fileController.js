// controllers/fileController.js

const prisma = require('../config/prismaPool');

async function createFileControl(req, res) {
  const user = req.user;
  const { id } = req.params;
  const upload = req.file;
  console.log(upload);

  await prisma.file.create({
    data: {
      path: upload.path,
      ogName: upload.originalname,
      filename: upload.filename,
      size: upload.size,
      folder: { connect: { id: parseInt(id) } },
      owner: { connect: { id: user.id } },
    },
  });
  res.redirect('/');
}

async function updateFileControl(req, res) {
  const { fileName } = req.body;
  const { id } = req.params;
  await prisma.file.update({
    where: { id: parseInt(id) },
    data: { ogName: fileName },
  });
  res.redirect('/');
}

async function deleteFileControl(req, res) {
  const { id } = req.params;
  await prisma.file.delete({ where: { id: parseInt(id) } });
  res.redirect('/');
}

async function downloadFileControl(req, res) {
  const { id } = req.params;
  const file = await prisma.file.findUnique({
    where: { id: parseInt(id) },
  });

  res.download(file.path, file.ogName);
}

module.exports = {
  createFileControl,
  updateFileControl,
  deleteFileControl,
  downloadFileControl,
};
