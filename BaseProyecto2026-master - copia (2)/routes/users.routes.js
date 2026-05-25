
const express = require("express");
const router = express.Router();
const usersDao = require("../dao/users.dao");

router.get('/', usersDao.getAll);
router.get('/:id', usersDao.getById);
router.post('/', usersDao.create);


router.post('/login', usersDao.login);

module.exports = router;