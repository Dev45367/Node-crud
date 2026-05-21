// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const { registerUser, getUsers, getUserById, updateUser } = require('../controllers/authController');

router.post('/register', registerUser);
router.get('/', getUsers);
// New Route - Get User by ID
router.get('/:id', getUserById);
router.put('/:id', updateUser);

module.exports = router;
