const Career = require('../models/Career');
const College = require('../models/College');
const Student = require('../models/Student');

// @desc    Create a Career
// @route   POST /api/admin/career
// @access  Private/Admin
exports.createCareer = async (req, res) => {
    try {
        const career = await Career.create(req.body);
        res.status(201).json({ success: true, data: career });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Create a College
// @route   POST /api/admin/college
// @access  Private/Admin
exports.createCollege = async (req, res) => {
    try {
        const college = await College.create(req.body);
        res.status(201).json({ success: true, data: college });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Get Dashboard Stats
// @route   GET /api/admin/stats
// @access  Private/Admin
exports.getStats = async (req, res) => {
    try {
        const studentCount = await Student.countDocuments();
        const careerCount = await Career.countDocuments();
        const collegeCount = await College.countDocuments();

        res.status(200).json({
            success: true,
            data: {
                students: studentCount,
                careers: careerCount,
                colleges: collegeCount
            }
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
