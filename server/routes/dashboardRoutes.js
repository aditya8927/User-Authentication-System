const express = require('express');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// @desc    Protected dashboard data for any authenticated user
// @route   GET /api/dashboard
// @access  Private (user, admin)
router.get('/', protect, (req, res) => {
  return res.status(200).json({
    success: true,
    message: `Welcome back, ${req.user.name}!`,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
      createdAt: req.user.createdAt,
    },
    session: {
      authenticated: true,
      tokenExpiresAt: req.tokenPayload?.exp
        ? new Date(req.tokenPayload.exp * 1000).toISOString()
        : null,
    },
  });
});

// @desc    Example role-protected route (bonus: basic authorization)
// @route   GET /api/dashboard/admin
// @access  Private (admin only)
router.get('/admin', protect, authorizeRoles('admin'), (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Admin access granted.',
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    },
  });
});

module.exports = router;
