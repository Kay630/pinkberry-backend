// routes/dashboard.js
const express = require('express');
const router = express.Router();
const db = require('../config/database'); // Adjust path if needed

// Get dashboard statistics
router.get('/stats', async (req, res) => {
    try {
        // Get total sales revenue
        const [totalSales] = await db.query('SELECT COALESCE(SUM(total), 0) as total FROM sales');
        
        // Get customer count
        const [customerCount] = await db.query('SELECT COUNT(*) as count FROM customers');
        
        // Get product count
        const [productCount] = await db.query('SELECT COUNT(*) as count FROM products');
        
        // Get low stock items (less than 30)
        const [lowStock] = await db.query('SELECT COUNT(*) as count FROM products WHERE stock < 30');
        
        // Get employee count
        const [employeeCount] = await db.query('SELECT COUNT(*) as count FROM employees');
        
        // Get supplier count
        const [supplierCount] = await db.query('SELECT COUNT(*) as count FROM suppliers');
        
        // Get total sales count
        const [salesCount] = await db.query('SELECT COUNT(*) as count FROM sales');
        
        res.json({
            success: true,
            data: {
                totalRevenue: parseFloat(totalSales[0].total) || 0,
                totalCustomers: customerCount[0].count,
                totalProducts: productCount[0].count,
                lowStockItems: lowStock[0].count,
                totalEmployees: employeeCount[0].count,
                totalSuppliers: supplierCount[0].count,
                totalSales: salesCount[0].count
            }
        });
    } catch (error) {
        console.error('Dashboard stats error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Error fetching dashboard statistics',
            error: error.message 
        });
    }
});

// Get recent activity
router.get('/recent-activity', async (req, res) => {
    try {
        const [recentSales] = await db.query(`
            SELECT 
                s.id,
                s.total,
                s.sale_date,
                s.status,
                c.name as customer_name,
                p.name as product_name
            FROM sales s
            LEFT JOIN customers c ON s.customer_id = c.id
            LEFT JOIN products p ON s.product_id = p.id
            ORDER BY s.sale_date DESC
            LIMIT 10
        `);
        
        res.json({
            success: true,
            data: recentSales
        });
    } catch (error) {
        console.error('Recent activity error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching recent activity',
            error: error.message
        });
    }
});

// Get sales summary by date range
router.get('/sales-summary', async (req, res) => {
    try {
        const { startDate, endDate } = req.query;
        
        let query = `
            SELECT 
                DATE(sale_date) as date,
                COUNT(*) as total_sales,
                SUM(total) as revenue
            FROM sales
        `;
        
        const params = [];
        if (startDate && endDate) {
            query += ` WHERE sale_date BETWEEN ? AND ?`;
            params.push(startDate, endDate);
        }
        
        query += ` GROUP BY DATE(sale_date) ORDER BY sale_date DESC LIMIT 30`;
        
        const [salesSummary] = await db.query(query, params);
        
        res.json({
            success: true,
            data: salesSummary
        });
    } catch (error) {
        console.error('Sales summary error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching sales summary',
            error: error.message
        });
    }
});

// Get top selling products
router.get('/top-products', async (req, res) => {
    try {
        const [topProducts] = await db.query(`
            SELECT 
                p.id,
                p.name,
                p.category,
                p.price,
                COUNT(s.id) as times_sold,
                SUM(s.quantity) as total_quantity,
                SUM(s.total) as total_revenue
            FROM products p
            LEFT JOIN sales s ON p.id = s.product_id
            GROUP BY p.id, p.name, p.category, p.price
            ORDER BY total_revenue DESC
            LIMIT 5
        `);
        
        res.json({
            success: true,
            data: topProducts
        });
    } catch (error) {
        console.error('Top products error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching top products',
            error: error.message
        });
    }
});

// Get top customers
router.get('/top-customers', async (req, res) => {
    try {
        const [topCustomers] = await db.query(`
            SELECT 
                c.id,
                c.name,
                c.membership,
                c.purchases,
                COUNT(s.id) as total_orders,
                SUM(s.total) as total_spent
            FROM customers c
            LEFT JOIN sales s ON c.id = s.customer_id
            GROUP BY c.id, c.name, c.membership, c.purchases
            ORDER BY total_spent DESC
            LIMIT 5
        `);
        
        res.json({
            success: true,
            data: topCustomers
        });
    } catch (error) {
        console.error('Top customers error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching top customers',
            error: error.message
        });
    }
});

module.exports = router;