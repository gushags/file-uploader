// routes/indexRouter.js
const { Router } = require('express');

const indexRouter = new Router();

/**
 * --------- GET routes -----------
 */
indexRouter.get('/', (req, res, next) => {
  res.render('index', { title: 'File Uploader' });
});

module.exports = indexRouter;
