// app.js

const express = require('express');
const path = require('node:path');
const passport = require('passport');
// const pgPool = require('./db/pool');
const flash = require('express-flash');
const methodOverride = require('method-override');
const expressSession = require('express-session');
const { PrismaSessionStore } = require('@quixo3/prisma-session-store');
const { PrismaClient } = require('./generated/prisma');

// Gives us access to variables set in the .env file via `process.env.VARIABLE_NAME` syntax
require('dotenv').config();

// Need to require the entire Passport config module so app.js knows about it
// require('./config/passport');

// Create the Express application
const app = express();

// Allow data to be read from req.body
app.use(express.urlencoded({ extended: true }));

// method override middleware
app.use(methodOverride('_method'));

// Get application ready to use ejs templates
// from 'views' folder
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Get app ready to serve static files from public
// like css and images
const assetsPath = path.join(__dirname, 'public');
app.use(express.static(assetsPath));

/**
 * -------------- SESSION SETUP ----------------
 *  (from prisma-session-stor docs)
 */

app.use(
  expressSession({
    cookie: {
      maxAge: 7 * 24 * 60 * 60 * 1000, // ms
    },
    secret: process.env.SECRET,
    resave: true,
    saveUninitialized: true,
    store: new PrismaSessionStore(new PrismaClient(), {
      checkPeriod: 2 * 60 * 1000, //ms
      dbRecordIdIsSessionId: true,
      dbRecordIdFunction: undefined,
    }),
  })
);

/**
 * -------------- PASSPORT AUTHENTICATION ----------------
 */

// app.use(passport.initialize());
// app.use(passport.session());

/**
 * -------------- FLASH SETUP -----------------
 */

app.use(flash());

app.use((req, res, next) => {
  console.log(req.session);
  console.log(req.user);
  res.locals.user = req.user;
  res.locals.errormsg = req.flash('error');
  next();
});

/**
 * -------------- ROUTERS ----------------
 */
// const indexRouter = require('./routes/indexRouter');

/**
 * -------------- ROUTES ----------------
 */
// app.use('/', indexRouter);
app.use('/', (req, res, next) => {
  res.render('index', { title: 'File Uploader' });
});

// Errorhandling router
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('error', {
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err : {},
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => {
  // This is important!
  // Without this, any startup errors will silently fail
  // instead of giving you a helpful error message.
  if (error) {
    throw error;
  }
  console.log(`File Uploader app - listening on port ${PORT}!`);
});
