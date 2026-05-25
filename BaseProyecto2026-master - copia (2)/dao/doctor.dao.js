const db = require('../services/mysql.service');

const getAll = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id_doctors, name, speciality, description FROM doctors');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id_doctors, name, speciality, description FROM doctors WHERE id_doctors = ?',
      [req.params.id]
    );
    if (!rows.length) {
      return res.status(404).json({ error: 'Doctor no encontrado' });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const create = async (req, res) => {
  try {
    const { name, speciality, description } = req.body;
    if (!name || !speciality) {
      return res.status(400).json({ error: "Bad Request: Faltan datos" });
    }
    const [result] = await db.query(
      'INSERT INTO doctors (name, speciality, description) VALUES (?, ?, ?)',
      [name, speciality, description]
    );
    res.status(201).json({
      id_doctors: result.insertId,
      name,
      speciality
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAll, getById, create };