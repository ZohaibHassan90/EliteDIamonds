const express = require('express');
const router = express.Router();

// Placeholder routes - will be implemented next
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Product routes - Coming soon!',
    endpoints: [
      'GET /api/products - Get all products',
      'GET /api/products/:id - Get single product',
      'POST /api/products - Create product (Admin)',
      'PUT /api/products/:id - Update product (Admin)',
      'DELETE /api/products/:id - Delete product (Admin)'
    ]
  });
});

module.exports = router;
