require('dotenv').config({ path: './server/.env' });
const db = require('./config/db');

async function checkTables() {
  try {
    const [rows] = await db.query('SHOW TABLES');
    console.log('Tables:', rows);
    
    for (const row of rows) {
        const tableName = Object.values(row)[0];
        try {
            const [createRow] = await db.query(`SHOW CREATE TABLE ${tableName}`);
            console.log(`\nCREATE TABLE ${tableName}:`);
            console.log(createRow[0]['Create Table']);
        } catch (e) {
            console.error(`Could not show create table for ${tableName}`);
        }
    }

    process.exit(0);
  } catch (error) {
    console.error('Failed to check tables:', error);
    process.exit(1);
  }
}

checkTables();
