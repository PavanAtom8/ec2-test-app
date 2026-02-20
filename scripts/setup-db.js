require('dotenv').config();
const { Pool } = require('pg');

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'todoapp',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
};

// First connect to default 'postgres' database to create our database
const adminPool = new Pool({
  ...dbConfig,
  database: 'postgres',
});

let pool;

async function setupDatabase() {
  console.log('Setting up PostgreSQL database...\n');

  try {
    // Test admin connection
    const connection = await adminPool.query('SELECT NOW()');
    console.log('✓ Connected to PostgreSQL');
    console.log(`  Server time: ${connection.rows[0].now}\n`);

    // Create database if it doesn't exist
    const dbName = dbConfig.database;
    const dbCheck = await adminPool.query(
      `SELECT 1 FROM pg_database WHERE datname = $1`,
      [dbName]
    );
    
    if (dbCheck.rows.length === 0) {
      await adminPool.query(`CREATE DATABASE ${dbName}`);
      console.log(`✓ Database "${dbName}" created\n`);
    } else {
      console.log(`✓ Database "${dbName}" already exists\n`);
    }

    // Close admin pool and connect to the actual database
    await adminPool.end();
    pool = new Pool(dbConfig);

    // Create todos table
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS todos (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        completed BOOLEAN DEFAULT false,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    await pool.query(createTableQuery);
    console.log('✓ Todos table created/verified\n');

    // Verify table exists
    const tableCheck = await pool.query(`
      SELECT column_name, data_type, column_default
      FROM information_schema.columns
      WHERE table_name = 'todos'
      ORDER BY ordinal_position
    `);
    
    console.log('Table structure:');
    tableCheck.rows.forEach(col => {
      console.log(`  - ${col.column_name}: ${col.data_type} (default: ${col.column_default || 'none'})`);
    });

    console.log('\n✓ Database setup complete!');
    
  } catch (err) {
    console.error('✗ Error:', err.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

setupDatabase();
