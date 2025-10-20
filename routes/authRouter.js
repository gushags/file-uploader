// routes/authRouter.js

const Router = require('express');

const authRouter = new Router();

/**
 * --------- GET requests ----------
 */
authRouter.get('/signup', (req, res) => {
  console.log('This is the signup route');
  res.redirect('/');
});

authRouter.get('/login', (req, res) => {
  console.log('This is the login route');
  res.redirect('/');
});

/**
 * --------- POST requests ----------
 */
authRouter.post('/signup', (req, res) => {
  console.log('This is the POST signup route');
  res.redirect('/');
});

module.exports = authRouter;
