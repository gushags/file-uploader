// config.passport.js

const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();
const { validatePassword } = require('../validators/userValidators');

passport.use(
  new LocalStrategy(
    { usernameField: 'username' },
    async (username, password, done) => {
      try {
        const user = await prisma.user.findUnique({
          where: { username: username },
        });
        if (!user) {
          return done(null, false, { message: 'Incorrect username.' });
        }

        const isValid = await validatePassword(user, password);
        if (!isValid) {
          return done(null, false, { message: 'Incorrect password.' });
        }
        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user.user_id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: id } });
    done(null, user);
  } catch (err) {
    done(err);
  }
});
