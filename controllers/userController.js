// controllers/userController.js

const { PrismaClient } = require('./generated/prisma');
const prisma = new PrismaClient();

async function createUser(req, res) {
  const { username, email, pwd } = req.body;
  const user = prisma.user.create(username, email, pwd);
  res.json(user);
}

module.exports = { createUser };
