const express = require('express');
const router = express.Router();

// Placeholder routes - will be implemented next
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Category routes - Coming soon!',
    endpoints: [
      'GET /api/categories - Get all categories',
      'GET /api/categories/:id - Get single category',
      'POST /api/categories - Create category (Admin)',
      'PUT /api/categories/:id - Update category (Admin)',
      'DELETE /api/categories/:id - Delete category (Admin)'
    ]
  });
});

module.exports = router;
