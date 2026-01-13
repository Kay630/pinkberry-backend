const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Get all employees
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM employees ORDER BY hire_date');
        res.json({ success: true, data: rows });
    } catch (error) {
        console.error('Employees fetch error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Error fetching employees',
            error: error.message 
        });
    }
});

module.exports = router;