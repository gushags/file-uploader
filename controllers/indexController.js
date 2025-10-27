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
      orderBy: { filename: 'asc' },
    });

    const folders = await prisma.folder.findMany({
      where: {
        ownerId: req.user.id,
        parentId: null, // root folders
      },
      orderBy: { name: 'asc' }, // sort root folders
      include: {
        files: {
          orderBy: { filename: 'asc' },
        },
        subfolders: {
          orderBy: { name: 'asc' },
          include: {
            files: {
              orderBy: { filename: 'asc' },
            },
            subfolders: {
              orderBy: { name: 'asc' },
              include: {
                files: {
                  orderBy: { filename: 'asc' },
                },
                subfolders: {
                  orderBy: { name: 'asc' },
                  include: {
                    files: {
                      orderBy: { filename: 'asc' },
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

async function displayFilesFromFolderControl(req, res) {
  const folderId = parseInt(req.params.id);
  const userId = req.user.id;

  const files = await prisma.file.findMany({
    where: {
      folderId: folderId,
      ownerId: userId,
    },
    select: {
      id: true,
      filename: true,
      size: true,
      createdAt: true,
      updatedAt: true,
      path: true,
      owner: { select: { username: true } },
    },
  });

  res.json({
    files: files.map((f) => ({
      ...f,
      ownerName: f.owner.username,
    })),
  });
}

module.exports = { getFilesFoldersControl, displayFilesFromFolderControl };
