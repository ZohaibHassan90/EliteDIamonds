const express = require('express');
const router = express.Router();

// Placeholder routes - will be implemented next
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Admin routes - Coming soon!',
    endpoints: [
      'GET /api/admin/dashboard - Get dashboard stats',
      'GET /api/admin/users - Get all users',
      'PUT /api/admin/users/:id/role - Update user role',
      'GET /api/admin/system - Get system information'
    ]
  });
});

module.exports = router;
