const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Get all suppliers
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM suppliers ORDER BY id');
        res.json({ success: true, data: rows });
    } catch (error) {
        console.error('Suppliers fetch error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Error fetching suppliers',
            error: error.message 
        });
    }
});

module.exports = router;