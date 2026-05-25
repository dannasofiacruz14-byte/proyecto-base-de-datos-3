const db = require('../services/mysql.service');

const getAll = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM content');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM content WHERE id_content = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Contenido no encontrado' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const create = async (req, res) => {
  try {
    const { title, description, type, doctors_id_doctors } = req.body;
    if (!title || !doctors_id_doctors) return res.status(400).json({ error: "Bad Request" });

    const [result] = await db.query(
      'INSERT INTO content (title, description, type, doctors_id_doctors) VALUES (?, ?, ?, ?)',
      [title, description, type, doctors_id_doctors]
    );
    res.status(201).json({ id_content: result.insertId, title });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAll, getById, create };