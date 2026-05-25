const express = require("express");
const router = express.Router();
const contentDao = require("../dao/content.dao");

router.get('/', contentDao.getAll);
router.get('/:id', contentDao.getById);
router.post('/', contentDao.create);

module.exports = router;