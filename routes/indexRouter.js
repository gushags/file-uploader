// routes/indexRouter.js
const { Router } = require('express');
const authRouter = require('./authRouter');
const fileRouter = require('./fileRouter');
const prisma = require('../config/prismaPool');
const {
  getFilesFoldersControl,
  displayFilesFromFolderControl,
} = require('../controllers/indexController');
const {
  createFolderControl,
  updateFolderControl,
  deleteFolderControl,
} = require('../controllers/folderController');
const { validateNewFolder } = require('../validators/folderValidator');

const indexRouter = new Router();

/**
 * --------- GET routes -----------
 */
indexRouter.get('/', getFilesFoldersControl);
indexRouter.get('/folder/:id/files', displayFilesFromFolderControl);

/**
 * --------- POST routes -----------
 */
indexRouter.post('/folder/:id', validateNewFolder, createFolderControl);
indexRouter.post('/update/:id', validateNewFolder, updateFolderControl);

/**
 * ------- DELETE routes -------
 */
indexRouter.delete('/delete/folder/:id', deleteFolderControl);

/**
 * ----- Mount Sub-routers --------
 */
indexRouter.use('/', authRouter);
indexRouter.use('/', fileRouter);

module.exports = indexRouter;
