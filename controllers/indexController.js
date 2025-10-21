// controllers/indexController.js

const prisma = require('../config/prismaPool');

async function getAllUserFiles(req, res, next) {
  try {
    if (!req.user) {
      return res.render('index', { title: 'File Uploader', files: [] });
    }

    const files = await prisma.file.findMany({
      where: { ownerId: req.user.id },
    });

    res.render('index', { title: 'File Uploader', files });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAllUserFiles };
