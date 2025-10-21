// controllers/folderController.js

const prisma = require('../config/prismaPool');
const { validationResult } = require('express-validator');

async function createFolderControl(req, res, next) {
  const { folder } = req.body;
  const user = req.user;
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const folders = await prisma.folder.findMany({
        where: { ownerId: user.id },
      });
      const files = await prisma.file.findMany({
        where: { ownerId: user.id },
      });
      return res.status(400).render('index', {
        title: 'File Uploader',
        errors: errors.array(),
        folders: folders,
        files: files,
      });
    }

    await prisma.folder.create({
      data: {
        name: folder,
        owner: { connect: { id: user.id } },
      },
    });

    res.redirect('/');
  } catch (err) {
    next(err);
  }
}

module.exports = { createFolderControl };
