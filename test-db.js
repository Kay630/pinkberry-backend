require('dotenv').config();
const db = require('./config/database'); // or wherever your db config is

async function testConnection() {
    try {
        console.log('🔄 Testing database connection...');
        console.log('📍 Host:', process.env.DB_HOST);
        console.log('👤 User:', process.env.DB_USER);
        console.log('🗄️  Database:', process.env.DB_NAME);
        
        // Simple query to test connection
        const [rows] = await db.query('SELECT 1 + 1 AS result');
        console.log('✅ Connection successful!');
        console.log('📊 Test query result:', rows[0].result);
        
        // Show all tables
        const [tables] = await db.query('SHOW TABLES');
        console.log('📋 Tables in database:', tables);
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Connection failed:', error.message);
        process.exit(1);
    }
}

testConnection();