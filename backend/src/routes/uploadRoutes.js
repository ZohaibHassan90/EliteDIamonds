const express = require('express');
const router = express.Router();

// Placeholder routes - will be implemented next
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Upload routes - Coming soon!',
    endpoints: [
      'POST /api/upload/image - Upload single image',
      'POST /api/upload/images - Upload multiple images',
      'DELETE /api/upload/:id - Delete uploaded file'
    ]
  });
});

module.exports = router;
