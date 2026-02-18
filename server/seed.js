require('dotenv').config({ path: './server/.env' });
const db = require('./config/db');

const seedData = async () => {
  const categories = [
    { 
      name: 'Cuci Kiloan', 
      icon: 'ShoppingBag', 
      description: 'Solusi hemat untuk pakaian sehari-hari. Minimal 3kg.',
      services: [
        { name: 'Reguler (2 Hari)', price: 7000, unit: 'kg' },
        { name: 'Express (1 Hari)', price: 10000, unit: 'kg' },
        { name: 'Kilat (6 Jam)', price: 15000, unit: 'kg' }
      ]
    },
    { 
      name: 'Satuan & Dry Clean', 
      icon: 'Shirt', 
      description: 'Perawatan detail untuk pakaian spesial Anda.',
      services: [
        { name: 'Kemeja / Kaos', price: 15000, unit: 'pcs' },
        { name: 'Celana Panjang', price: 20000, unit: 'pcs' },
        { name: 'Jaket / Hoodie', price: 25000, unit: 'pcs' },
        { name: 'Jas / Blazer', price: 35000, unit: 'stell' },
        { name: 'Gaun / Dress', price: 45000, unit: 'pcs' }
      ]
    },
    { 
      name: 'Karpet & Bedcover', 
      icon: 'Archive', 
      description: 'Cuci bersih mendalam, bebas tungau dan debu.',
      services: [
        { name: 'Bedcover Kecil', price: 25000, unit: 'pcs' },
        { name: 'Bedcover Besar', price: 35000, unit: 'pcs' },
        { name: 'Sprei Set', price: 15000, unit: 'set' },
        { name: 'Boneka Kecil', price: 10000, unit: 'pcs' },
        { name: 'Karpet Tipis', price: 15000, unit: 'm²' }
      ]
    },
    { 
      name: 'Cuci Sepatu & Tas', 
      icon: 'Scissors', 
      description: 'Treatment khusus untuk sepatu dan tas kesayangan.',
      services: [
        { name: 'Fast Clean (Bagian Luar)', price: 25000, unit: 'pasang' },
        { name: 'Deep Clean (Luar Dalam)', price: 40000, unit: 'pasang' },
        { name: 'Unyellowing', price: 50000, unit: 'pasang' },
        { name: 'Tas Kecil / Slingbag', price: 30000, unit: 'pcs' },
        { name: 'Tas Ransel / Carrier', price: 45000, unit: 'pcs' }
      ]
    }
  ];

  console.log('Seeding data...');

  try {
    // 0. Drop existing tables to ensure schema matches
    await db.query('SET FOREIGN_KEY_CHECKS = 0');
    await db.query('DROP TABLE IF EXISTS services');
    await db.query('DROP TABLE IF EXISTS service_categories');
    
    // 1. Ensure Tables Exist
    console.log('Creating tables...');
    
    await db.query(`
      CREATE TABLE IF NOT EXISTS service_categories (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(50) NOT NULL UNIQUE,
        icon VARCHAR(50) DEFAULT NULL,
        description TEXT
      ) ENGINE=InnoDB;
    `);

    await db.query(`
      CREATE TABLE IF NOT EXISTS services (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        category_id INT UNSIGNED NOT NULL,
        name VARCHAR(100) NOT NULL,
        price INT NOT NULL DEFAULT 0,
        unit VARCHAR(20) NOT NULL DEFAULT 'pcs',
        is_active TINYINT(1) DEFAULT 1
      ) ENGINE=InnoDB;
    `);
    
    await db.query('SET FOREIGN_KEY_CHECKS = 1');

    // 2. Insert Data
    for (const cat of categories) {
      // Insert Category
      // We use INSERT IGNORE for category name, but we need the ID to insert services.
      // So we'll try to insert, then select to get the ID.
      try {
        await db.execute(
          'INSERT INTO service_categories (name, icon, description) VALUES (?, ?, ?)',
          [cat.name, cat.icon, cat.description]
        );
      } catch (e) {
        if (e.code !== 'ER_DUP_ENTRY') throw e;
      }
      
      const [rows] = await db.execute('SELECT id FROM service_categories WHERE name = ?', [cat.name]);
      const categoryId = rows[0].id;

      // Insert Services for this Category
      for (const svc of cat.services) {
        // Simple check to avoid duplicates based on name
        const [existing] = await db.execute('SELECT id FROM services WHERE name = ?', [svc.name]);
        if (existing.length === 0) {
           await db.execute(
            'INSERT INTO services (category_id, name, price, unit) VALUES (?, ?, ?, ?)',
            [categoryId, svc.name, svc.price, svc.unit]
          );
          console.log(`Added: ${svc.name}`);
        } else {
          console.log(`Skipped (exists): ${svc.name}`);
        }
      }
    }

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Failed to seed data:', error);
    process.exit(1);
  }
};

seedData();
