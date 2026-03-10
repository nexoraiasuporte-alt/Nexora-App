const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

async function runMigrations() {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  console.log('Connected to database');

  const migrationFile = path.join(__dirname, '../supabase/migrations/001_admin.sql');
  const sql = fs.readFileSync(migrationFile, 'utf8');

  try {
    await client.query(sql);
    console.log('Migration 001_admin.sql executed successfully');
  } catch (err) {
    console.error('Migration error:', err.message);
    throw err;
  } finally {
    await client.end();
  }
}

runMigrations().catch((err) => {
  console.error('Fatal migration error:', err);
  process.exit(1);
});
