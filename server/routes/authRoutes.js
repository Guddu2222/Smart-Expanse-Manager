const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getMe, verifyEmail, resendVerification, logoutUser, forgotPassword, resetPassword, updateProfileImage } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');

router.post('/register', upload.single('profileImage'), registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getMe);
router.post('/verify-email', verifyEmail);
router.post('/resend-verification', resendVerification);
router.post('/forgot-password', forgotPassword);
router.put('/reset-password/:token', resetPassword);
router.put('/profile-image', protect, upload.single('profileImage'), updateProfileImage);
router.get('/logout', logoutUser);

module.exports = router;
