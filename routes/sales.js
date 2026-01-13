const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Get all sales
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT s.*, c.name as customer_name, p.name as product_name 
            FROM sales s
            LEFT JOIN customers c ON s.customer_id = c.id
            LEFT JOIN products p ON s.product_id = p.id
            ORDER BY s.sale_date DESC
        `);
        res.json({ success: true, data: rows });
    } catch (error) {
        console.error('Sales fetch error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Error fetching sales',
            error: error.message 
        });
    }
});

module.exports = router;