const pool = require('./config/db');

async function checkDB() {
    let conn;
    try {
        conn = await pool.getConnection();
        const [rows] = await conn.query('SHOW TABLES');
        console.log('Tables in database:', rows);
    } catch (err) {
        console.error('Connection Error:', err.message);
    } finally {
        if (conn) conn.release();
        process.exit();
    }
}

checkDB();
