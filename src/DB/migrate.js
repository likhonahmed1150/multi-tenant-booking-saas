const fs = require('fs');
const path = require('path');
const { pool } = require('./index');

async function runSchema() {
  try {
    const schemaPath = path.join(__dirname, '../db/schema.sql');
    const sql = fs.readFileSync(schemaPath, 'utf8');

    await pool.query(sql);
    console.log('Database schema applied successfully.');
  } catch (err) {
    console.error('Failed to apply schema:', err);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

runSchema();