
const express = require("express");
const router = express.Router();
const interactionDao = require("../dao/interaction.dao");

router.post('/', interactionDao.registrarClic);

router.post('/etl', interactionDao.ejecutarETL);

module.exports = router;