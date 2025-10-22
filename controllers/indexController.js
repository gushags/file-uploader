// controllers/indexController.js

const prisma = require('../config/prismaPool');

async function getFilesFoldersControl(req, res, next) {
  try {
    if (!req.user) {
      return res.render('index', {
        title: 'File Uploader',
        files: [],
        folders: [],
      });
    }

    const files = await prisma.file.findMany({
      where: { ownerId: req.user.id },
    });

    const folders = await prisma.folder.findMany({
      where: {
        ownerId: req.user.id,
        parentId: null,
      },
      include: {
        files: true,
        subfolders: {
          include: {
            files: true,
            subfolders: {
              include: {
                files: true,
                subfolders: {
                  include: {
                    files: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    res.render('index', { title: 'File Uploader', files, folders });
  } catch (err) {
    next(err);
  }
}

module.exports = { getFilesFoldersControl };
