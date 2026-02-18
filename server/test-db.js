require('dotenv').config({ path: './server/.env' });
const db = require('./config/db');

async function testConnection() {
  try {
    console.log('Testing database connection...');
    const [rows] = await db.query('SELECT 1');
    console.log('Database connected successfully:', rows);

    console.log('Fetching service categories...');
    const [categories] = await db.query('SELECT * FROM service_categories');
    console.table(categories);

    console.log('Fetching services...');
    const [services] = await db.query('SELECT * FROM services LIMIT 5');
    console.table(services);

    process.exit(0);
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
}

testConnection();
