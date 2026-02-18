const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get All Services (Grouped by Category)
router.get('/', async (req, res) => {
  try {
    const [categories] = await db.execute('SELECT * FROM service_categories');
    const [services] = await db.execute('SELECT * FROM services WHERE is_active = 1');
    
    const servicesWithCategory = services.map(service => {
      const category = categories.find(c => c.id === service.category_id);
      return {
        ...service,
        category: category ? category.name : 'Unknown'
      };
    });

    res.json(servicesWithCategory);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get Categories
router.get('/categories', async (req, res) => {
  try {
    const [categories] = await db.execute('SELECT * FROM service_categories');
    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Create Category
router.post('/categories', async (req, res) => {
  const { name, icon, description } = req.body;
  try {
    const [result] = await db.execute(
      'INSERT INTO service_categories (name, icon, description) VALUES (?, ?, ?)',
      [name, icon, description]
    );
    res.json({ id: result.insertId, name, icon, description, success: true });
  } catch (error) {
    console.error(error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'Kategori sudah ada' });
    }
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Delete Category
router.delete('/categories/:id', async (req, res) => {
  const { id } = req.params;
  try {
    // Check if category has services
    const [services] = await db.execute('SELECT id FROM services WHERE category_id = ? AND is_active = 1', [id]);
    if (services.length > 0) {
      return res.status(400).json({ message: 'Kategori tidak bisa dihapus karena masih memiliki layanan aktif' });
    }

    await db.execute('DELETE FROM service_categories WHERE id = ?', [id]);
    res.json({ success: true, message: 'Kategori berhasil dihapus' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Create Service
router.post('/', async (req, res) => {
  const { name, category_id, price, unit } = req.body;
  try {
    const [result] = await db.execute(
      'INSERT INTO services (name, category_id, price, unit) VALUES (?, ?, ?, ?)',
      [name, category_id, price, unit]
    );
    res.json({ id: result.insertId, name, category_id, price, unit, success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Update Service
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, category_id, price, unit } = req.body;
  try {
    await db.execute(
      'UPDATE services SET name = ?, category_id = ?, price = ?, unit = ? WHERE id = ?',
      [name, category_id, price, unit, id]
    );
    res.json({ id, name, category_id, price, unit, success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Delete Service (Soft Delete)
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    // Soft delete: set is_active = 0
    await db.execute('UPDATE services SET is_active = 0 WHERE id = ?', [id]);
    res.json({ success: true, message: 'Service deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
