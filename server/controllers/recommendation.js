const Career = require('../models/Career');
const College = require('../models/College');
const Student = require('../models/Student');
const StateCity = require('../models/StateCity');

// @desc    Get Career Recommendations
// @route   POST /api/recommend/careers
// @access  Private
exports.getCareers = async (req, res) => {
    try {
        const { fullName, education, domain, subDomain, marks, state, city, userId } = req.body;

        if (!userId) {
            return res.status(400).json({ success: false, message: 'User ID is required' });
        }

        // Logical Hierarchy Mapping
        let targetEducation = [];
        if (education === '10th') {
            targetEducation = ['10th']; // Next step: Intermediate/Diploma
        } else if (education.includes('12th')) {
            targetEducation = ['12th', '12th Science', '12th Commerce', '12th Arts']; // Next step: UG
        } else if (['B.Tech / BE', 'B.Com', 'BBA', 'BA', 'BSc'].includes(education)) {
            targetEducation = ['UG', 'B.Tech', 'BE', 'B.Com', 'BBA', 'BA', 'BSc']; // Next step: PG / Jobs
        } else {
            targetEducation = [education];
        }

        // 1. Fetch potential careers
        let allCareers = await Career.find({});

        // 2. Score careers
        let scoredCareers = allCareers.map(career => {
            let score = 0;
            
            // Domain Match (50 points)
            const domainMatch = domain.includes(career.domain);
            if (domainMatch) score += 50;

            // Education Match (20 points)
            // A career is relevant if its educationRequired includes our current education level
            const educationMatch = career.educationRequired.some(edu => targetEducation.includes(edu));
            if (educationMatch) score += 20;

            // Marks Match (30 points)
            const marksMatch = marks >= career.minMarks;
            if (marksMatch) score += 30;

            return {
                ...career._doc,
                score,
                matchPercent: score,
                reason: domainMatch 
                    ? `Strongly aligns with your interest in ${career.domain}.` 
                    : `Alternative path in ${career.domain} based on your profile.`
            };
        });

        // 3. Filter and Sort
        // Must have some education match or domain match to be relevant
        let filteredCareers = scoredCareers.filter(c => c.score >= 50);

        // If no results, broaden search
        if (filteredCareers.length === 0) {
            filteredCareers = scoredCareers.sort((a, b) => b.score - a.score).slice(0, 5);
        } else {
            filteredCareers.sort((a, b) => b.score - a.score);
        }

        const sortedCareers = filteredCareers.slice(0, 10);

        // Save/Update student profile and history
        if (userId) {
            await Student.findOneAndUpdate(
                { userId: userId },
                {
                    fullName,
                    education,
                    domain,
                    subDomain,
                    marks,
                    state,
                    city,
                    $push: {
                        searchHistory: {
                            date: new Date(),
                            profile: { education, marks, domain, subDomain, state, city },
                            careers: sortedCareers.map(c => c._id)
                        }
                    }
                },
                { new: true, upsert: true }
            );
        }

        res.status(200).json({
            success: true,
            count: sortedCareers.length,
            data: sortedCareers,
            message: sortedCareers.length > 0 
                ? `Found ${sortedCareers.length} career paths matching your profile.`
                : "We couldn't find exact matches, but here are some recommended paths."
        });
    } catch (err) {
        console.error('Recommend Career Error:', err);
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Get College Recommendations
// @route   GET /api/recommend/colleges
// @access  Private
exports.getColleges = async (req, res) => {
    try {
        const { careerId, city, marks } = req.query;
        const userMarks = parseInt(marks) || 0;

        if (!careerId || !city) {
            return res.status(400).json({ success: false, message: 'Career ID and City are required' });
        }

        const career = await Career.findById(careerId);
        if (!career) {
            return res.status(404).json({ success: false, message: 'Career not found' });
        }

        // Step 1: Match Career -> Course (using relatedCourses)
        // Step 2: Match City (Strict)
        // Step 3: Apply Cutoff (college.lastCutoff <= user.marks + 5)
        
        let query = {
            city: { $regex: new RegExp(`^${city}$`, "i") },
            lastCutoff: { $lte: userMarks + 5 },
            coursesOffered: { $in: career.relatedCourses }
        };

        const colleges = await College.find(query);

        // Add probability labels
        const processedColleges = colleges.map(col => {
            const collegeData = { ...col._doc };
            const cutoff = col.lastCutoff;

            if (cutoff <= userMarks) {
                collegeData.probability = 'High';
                collegeData.categoryLabel = 'Safe';
                collegeData.reason = 'Excellent choice for your score tier.';
            } else if (cutoff <= userMarks + 3) {
                collegeData.probability = 'Medium';
                collegeData.categoryLabel = 'Match';
                collegeData.reason = 'Great match to your current standing.';
            } else {
                collegeData.probability = 'Low';
                collegeData.categoryLabel = 'Dream';
                collegeData.reason = 'Ambitious goal, attainable through higher rounds.';
            }
            return collegeData;
        });

        // Sort: Safe first, then by cutoff closeness
        processedColleges.sort((a, b) => a.lastCutoff - b.lastCutoff);
        res.status(200).json({
            success: true,
            count: processedColleges.length,
            data: processedColleges
        });
    } catch (err) {
        console.error('Recommend College Error:', err);
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Get All Locations (States & Cities)
// @route   GET /api/recommend/locations
// @access  Public
exports.getLocations = async (req, res) => {
    try {
        const locations = await StateCity.find().sort({ state: 1 });
        res.status(200).json({
            success: true,
            data: locations
        });
    } catch (err) {
        console.error('Get Locations Error:', err);
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Get Career Details by ID
// @route   GET /api/recommend/career/:id
// @access  Private
exports.getCareerDetails = async (req, res) => {
    try {
        const career = await Career.findById(req.params.id);
        if (!career) {
            return res.status(404).json({ success: false, message: 'Career not found' });
        }
        res.status(200).json({ success: true, data: career });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Get User Search History
// @route   GET /api/recommend/history
// @access  Private
exports.getHistory = async (req, res) => {
    try {
        const userId = req.user.id || req.user._id;
        const student = await Student.findOne({ userId })
            .populate('searchHistory.careers');
        
        if (!student) {
            return res.status(200).json({ success: true, data: [] });
        }

        res.status(200).json({
            success: true,
            data: student.searchHistory.sort((a, b) => b.date - a.date)
        });
    } catch (err) {
        console.error('Get History Error:', err);
        res.status(500).json({ success: false, message: err.message });
    }
};

// @desc    Clear Search History
// @route   DELETE /api/recommend/history
// @access  Private
exports.clearHistory = async (req, res) => {
    try {
        const userId = req.user.id || req.user._id;
        await Student.findOneAndUpdate(
            { userId },
            { $set: { searchHistory: [] } }
        );
        res.status(200).json({ success: true, message: 'Your search history has been cleared.' });
    } catch (err) {
        console.error('Clear History Error:', err);
        res.status(500).json({ success: false, message: err.message });
    }
};
