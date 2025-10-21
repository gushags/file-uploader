// routes/indexRouter.js
const { Router } = require('express');
const authRouter = require('./authRouter');
const fileRouter = require('./fileRouter');
const prisma = require('../config/prismaPool');
const { getAllUserFiles } = require('../controllers/indexController');

const indexRouter = new Router();

/**
 * --------- GET routes -----------
 */
indexRouter.get('/', getAllUserFiles);

/**
 * ----- Mount Sub-routers --------
 */
indexRouter.use('/', authRouter);
indexRouter.use('/', fileRouter);

module.exports = indexRouter;
