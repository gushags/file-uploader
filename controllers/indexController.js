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
        ownerId: req.user.id, // Only folders that belong to the current user
      },
      include: {
        files: {
          where: {
            folderId: { not: null }, // Only files that are actually in a folder
            ownerId: req.user.id, // Only files that belong to the current user
          },
        },
        subfolders: {
          where: { ownerId: req.user.id }, // Subfolders also must belong to this user
          include: {
            files: {
              where: {
                folderId: { not: null },
                ownerId: req.user.id,
              },
            },
            subfolders: {
              where: { ownerId: req.user.id },
              include: {
                files: {
                  where: {
                    folderId: { not: null },
                    ownerId: req.user.id,
                  },
                },
                subfolders: {
                  where: { ownerId: req.user.id },
                  include: {
                    files: {
                      where: {
                        folderId: { not: null },
                        ownerId: req.user.id,
                      },
                    },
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
