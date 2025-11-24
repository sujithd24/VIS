const userController = require('../controllers/userController');
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');

// User registration
router.post('/register', userController.registerUser);
// User login
router.post('/login', userController.login);
// Get all users (admin only)
router.get('/', authMiddleware,  userController.getAllUsers);
// Update user by ID
router.put('/:id', authMiddleware,  userController.updateUser);

// Delete user by ID (admin only)
router.delete('/:id', authMiddleware,  userController.deleteUser);
// Get user by ID
router.get('/:id', authMiddleware,  userController.getUserById);

module.exports = router;