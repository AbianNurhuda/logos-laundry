const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Login Admin
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const [rows] = await db.execute('SELECT * FROM admins WHERE username = ?', [username]);

    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Username tidak ditemukan' });
    }

    const admin = rows[0];

    // Simple password check (In production, use bcrypt!)
    if (password !== admin.password) {
      return res.status(401).json({ success: false, message: 'Password salah' });
    }

    res.json({
      success: true,
      data: {
        id: admin.id,
        username: admin.username,
        name: admin.name
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

module.exports = router;
