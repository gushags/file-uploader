// controllers/userController.js

const prisma = require('../config/prismaPool');
const bcrypt = require('bcrypt');
const { validationResult } = require('express-validator');

async function createUserControl(req, res, next) {
  const { username, firstname, lastname, email, pwd } = req.body;
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render('signup', {
        title: 'Sign Up',
        errors: errors.array(),
        data: req.body,
      });
    }
    const hashedPassword = await bcrypt.hash(pwd, 10);
    const user = await prisma.user.create({
      data: {
        username: username,
        firstname: firstname,
        lastname: lastname,
        email: email,
        pwd: hashedPassword,
      },
    });
    // create root folder named after username
    await prisma.folder.create({
      data: {
        name: user.username,
        owner: { connect: { id: user.id } },
      },
    });
    res.redirect('/');
  } catch (err) {
    console.error(err);
    next(err); // let Express handle error
  }
}

module.exports = { createUserControl };
