// controllers/folderController.js

const prisma = require('../config/prismaPool');
const { validationResult } = require('express-validator');

async function createFolderControl(req, res, next) {
  const { folder } = req.body;
  const { id } = req.params;
  const user = req.user;
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const folders = await prisma.folder.findMany({
        where: {
          ownerId: req.user.id,
          parentId: null, // only top-level folders
        },
        include: {
          files: {
            where: { ownerId: req.user.id },
          },
          subfolders: {
            include: {
              files: {
                where: { ownerId: req.user.id },
              },
              subfolders: {
                include: {
                  files: {
                    where: { ownerId: req.user.id },
                  },
                  subfolders: {
                    include: {
                      files: {
                        where: { ownerId: req.user.id },
                      },
                    },
                  },
                },
              },
            },
          },
        },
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
        parent: { connect: { id: parseInt(id) } },
        owner: { connect: { id: user.id } },
      },
    });

    res.redirect('/');
  } catch (err) {
    next(err);
  }
}

async function updateFolderControl(req, res) {
  const { folderName } = req.body;
  const { id } = req.params;
  await prisma.folder.update({
    where: { id: parseInt(id) },
    data: { name: folderName },
  });
  res.redirect('/');
}

async function deleteFolderControl(req, res) {
  const { id } = req.params;
  console.log(id);
  await prisma.folder.delete({ where: { id: parseInt(id) } });
  res.redirect('/');
}

module.exports = {
  createFolderControl,
  updateFolderControl,
  deleteFolderControl,
};
