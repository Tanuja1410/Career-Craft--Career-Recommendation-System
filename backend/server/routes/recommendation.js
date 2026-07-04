const express = require('express');
const { recommendCareer, recommendCollege } = require('../controllers/recommendation');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Support both /api/recommend and /api/recommend/career
router.post('/', protect, recommendCareer);
router.post('/career', protect, recommendCareer);

// College recommendations
router.get('/college', protect, recommendCollege);
router.get('/colleges', protect, recommendCollege); // Alias for consistency

module.exports = router;
