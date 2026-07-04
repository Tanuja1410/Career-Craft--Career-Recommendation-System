const express = require('express');
const { createCareer, createCollege, getStats } = require('../controllers/admin');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);
router.use(authorize('admin'));

router.post('/career', createCareer);
router.post('/college', createCollege);
router.get('/stats', getStats);

module.exports = router;
