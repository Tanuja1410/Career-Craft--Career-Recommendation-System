const express = require('express');
const { 
    getCareers, 
    getColleges, 
    getLocations, 
    getCareerDetails,
    getHistory,
    clearHistory
} = require('../controllers/recommendation');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/careers', protect, getCareers);
router.get('/colleges', protect, getColleges);
router.get('/locations', getLocations);
router.get('/career/:id', protect, getCareerDetails);
router.get('/history', protect, getHistory);
router.delete('/history', protect, clearHistory);

module.exports = router;
