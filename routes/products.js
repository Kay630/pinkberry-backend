const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Get all products
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT p.*, s.name as supplier_name 
            FROM products p 
            LEFT JOIN suppliers s ON p.supplier_id = s.id
            ORDER BY p.id
        `);
        res.json({ success: true, data: rows });
    } catch (error) {
        console.error('Products fetch error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Error fetching products',
            error: error.message 
        });
    }
});

module.exports = router;