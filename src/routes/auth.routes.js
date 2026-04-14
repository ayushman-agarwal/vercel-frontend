const express = require('express');
const router = express.Router()
const { registerUserController, loginUserController, logoutUserController, getMeController } = require('../controllers/auth.controller');
const middleware = require('../middlewares/auth.middleware');


/**
 * @route POST api/auth/register
 * @desc Register a new user
 * @access Public
 */
router.post('/register', registerUserController);

/**
 * @route POST api/auth/login
 * @desc Login a user
 * @access Public
 */
router.post('/login', loginUserController);

/**
 * @route GET api/auth/logout
 * @desc clear the token cookie and add the token to blacklist
 * @access Public
 */
router.get('/logout', logoutUserController);

/**
 * @route GET api/auth/get-me
 * @desc Get current user details
 * @access Private
 */
router.get('/get-me', middleware.authUser, getMeController);

module.exports = router;
