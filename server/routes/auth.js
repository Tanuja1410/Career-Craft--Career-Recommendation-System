const express = require('express');
const { 
    register, 
    login, 
    getMe, 
    forgotPassword, 
    resetPassword, 
    getCaptcha 
} = require('../controllers/auth');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/captcha', getCaptcha);
router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.post('/forgot-password', forgotPassword);
router.put('/reset-password/:resettoken', resetPassword);

module.exports = router;
