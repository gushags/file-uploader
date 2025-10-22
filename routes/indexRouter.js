// routes/indexRouter.js
const { Router } = require('express');
const authRouter = require('./authRouter');
const fileRouter = require('./fileRouter');
const prisma = require('../config/prismaPool');
const { getFilesFoldersControl } = require('../controllers/indexController');
const { createFolderControl } = require('../controllers/folderController');
const { validateNewFolder } = require('../validators/folderValidator');

const indexRouter = new Router();

/**
 * --------- GET routes -----------
 */
indexRouter.get('/', getFilesFoldersControl);

/**
 * --------- POST routes -----------
 */
indexRouter.post('/folder/:id', validateNewFolder, createFolderControl);

/**
 * ----- Mount Sub-routers --------
 */
indexRouter.use('/', authRouter);
indexRouter.use('/', fileRouter);

module.exports = indexRouter;
