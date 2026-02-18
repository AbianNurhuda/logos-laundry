const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get Settings
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM settings');
    const settings = {};
    rows.forEach(row => {
      settings[row.setting_key] = row.setting_value;
    });
    res.json(settings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Update Settings
router.post('/', async (req, res) => {
  const settings = req.body; // { fonnte_token: '...', owner_phone: '...' }
  
  try {
    const keys = Object.keys(settings);
    for (const key of keys) {
      await db.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, settings[key], settings[key]]
      );
    }
    res.json({ success: true, message: 'Settings saved' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
