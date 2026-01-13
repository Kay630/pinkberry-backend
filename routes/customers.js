const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Get all customers
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM customers ORDER BY last_visit DESC');
        res.json({ success: true, data: rows });
    } catch (error) {
        console.error('Customers fetch error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Error fetching customers',
            error: error.message 
        });
    }
});

module.exports = router;