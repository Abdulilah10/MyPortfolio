const express = require('express');
const router = express.Router();

const usersController = require('../controllers/user');
const auth = require('../middleware/auth');

// POST sign up
router.post('/signup', usersController.addUser);

// POST sign in
router.post('/signin', usersController.signIn);

// GET all users
router.get('/', usersController.getUsers);

// GET user by ID
router.get('/:id', usersController.getUserById);

// POST new user
router.post('/', usersController.addUser);

// PUT update user by ID
router.put('/:id', auth, usersController.updateUser);

// DELETE user by ID
router.delete('/:id', auth, usersController.deleteUser);

module.exports = router;