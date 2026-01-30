const express = require('express');
const router = express.Router();
const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  searchUsers,
  exportUsersToCSV
} = require('../controllers/userController');

// Export route (must be before :id route)
router.get('/export/csv', exportUsersToCSV);

// Search route
router.get('/search', searchUsers);

// CRUD routes
router.route('/')
  .get(getUsers)
  .post(createUser);

router.route('/:id')
  .get(getUserById)
  .put(updateUser)
  .delete(deleteUser);

module.exports = router;
