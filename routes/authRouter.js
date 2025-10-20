// routes/authRouter.js

const { Router } = require('express');
const { createUserControl } = require('../controllers/userController');
const { validateNewUser } = require('../validators/userValidators');
const passport = require('passport');

const authRouter = Router();

/**
 * --------- GET requests ----------
 */
authRouter.get('/signup', (req, res) => {
  console.log('This is the signup route');
  res.render('signup', { title: 'Sign Up', data: null });
});

authRouter.get('/login', (req, res) => {
  res.render('login');
});
authRouter.get('/success', (req, res) => {
  res.render('success');
});
authRouter.get('/logout', (req, res, next) => {
  req.logout(function (err) {
    if (err) {
      return next(err);
    }
    res.redirect('/');
  });
});

/**
 * --------- POST requests ----------
 */
authRouter.post('/signup', validateNewUser, createUserControl);
authRouter.post(
  '/login',
  passport.authenticate('local', {
    successRedirect: '/success',
    failureRedirect: '/login',
    failureFlash: true,
  })
);

module.exports = authRouter;
