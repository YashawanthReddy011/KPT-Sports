const express = require('express');
const router = express.Router();
const {
  getGroupResults,
  createGroupResult,
  updateGroupResult,
  deleteGroupResult
} = require('../controllers/groupResult.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

// GET all group results (public)
router.get('/', getGroupResults);

// POST group result (admin only)
router.post('/', authMiddleware, roleMiddleware(['admin']), createGroupResult);

// PUT group result (admin only)
router.put('/:id', authMiddleware, roleMiddleware(['admin']), updateGroupResult);

// DELETE group result (admin only)
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), deleteGroupResult);

module.exports = router;
