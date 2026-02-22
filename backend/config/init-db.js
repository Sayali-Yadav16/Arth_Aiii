const pool = require('./db');
const fs = require('fs');
const path = require('path');

async function initDB() {
    let conn;
    try {
        const schemaPath = path.join(__dirname, 'schema.sql');
        const sql = fs.readFileSync(schemaPath, 'utf8');

        // Split SQL by semicolon to execute one by one
        const statements = sql
            .split(';')
            .map(s => s.trim())
            .filter(s => s.length > 0);

        conn = await pool.getConnection();
        console.log('✅ Connected to database. Initializing schema...');

        for (const statement of statements) {
            console.log(`Executing: ${statement.substring(0, 50)}...`);
            await conn.query(statement);
            console.log(`✅ Statement executed successfully.`);
        }

        console.log('🎉 Database initialization complete!');
    } catch (err) {
        console.error('❌ Error initializing database:', err.message);
    } finally {
        if (conn) conn.release();
        process.exit();
    }
}

initDB();
