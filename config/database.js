const mysql = require('mysql2');
require('dotenv').config();

// DEBUG: Print what dotenv is reading
console.log('='.repeat(50));
console.log('🔍 DEBUG: Environment Variables');
console.log('='.repeat(50));
console.log('MYSQL_URL:', process.env.MYSQL_URL ? 'Found ✅' : 'Not found ❌');
console.log('='.repeat(50));

// Create connection pool using MYSQL_URL
const pool = mysql.createPool(process.env.MYSQL_URL);

// Get promise-based pool
const promisePool = pool.promise();

// Test database connection
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Database connection error:', err);
        return;
    }
    console.log('✅ Database connected successfully!');
    console.log('🌐 Connected to Railway MySQL via TCP Proxy');
    connection.release();
});

module.exports = promisePool;