
const db = require('../services/mysql.service');

const { generarSalt, generarHash, verificarContrasena } = require('../seguridad');


const getAll = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id_user, name, email FROM users');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



const getById = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id_user, name, email FROM users WHERE id_user = ?',
      [req.params.id]
    );

    if (!rows.length) {
      return res.status(404).json({ error: 'No encontrado' });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error("ERROR REAL:", err);
    res.status(500).json({ error: err.message });
  }
};

const create = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Bad Request" });
    }

    const [existing] = await db.query(
      'SELECT id_user FROM users WHERE email = ?',
      [email]
    );

    if (existing.length > 0) {
      return res.status(409).json({ error: "El email ya está registrado" });
    }


    const salt = generarSalt();
    const passwordHash = generarHash(password, salt);


    const [result] = await db.query(
      'INSERT INTO users (name, email, salt, password_hash) VALUES (?, ?, ?, ?)',
      [name, email, salt, passwordHash]
    );

    res.status(201).json({
      id_user: result.insertId,
      name,
      email
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email y contraseña requeridos" });
    }

    
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);

    if (rows.length === 0) {
      return res.status(401).json({ error: "Credenciales incorrectas" });
    }

    const usuario = rows[0];


    const esValido = verificarContrasena(password, usuario.salt, usuario.password_hash);

    if (!esValido) {
      return res.status(401).json({ error: "Credenciales incorrectas" });
    }

  
    res.json({
      mensaje: "Inicio de sesión exitoso ",
      usuario: {
        id_user: usuario.id_user,
        name: usuario.name,
        email: usuario.email
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAll, getById, create, login };