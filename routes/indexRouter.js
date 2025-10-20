// routes/indexRouter.js
const { Router } = require('express');
const authRouter = require('./authRouter');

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

module.exports = indexRouter;
