// routes/indexRouter.js
const { Router } = require('express');
const authRouter = require('./authRouter');
const fileRouter = require('./fileRouter');

const indexRouter = new Router();

/**
 * --------- GET routes -----------
 */
indexRouter.get('/', (req, res, next) => {
  res.render('index', { title: 'File Uploader' });
});

/**
 * ----- Mount Sub-routers --------
 */
indexRouter.use('/', authRouter);
indexRouter.use('/', fileRouter);

module.exports = indexRouter;
