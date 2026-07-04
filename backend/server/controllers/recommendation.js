const Career = require('../models/Career');
const College = require('../models/College');
const Student = require('../models/Student');

// @desc    Get Career Recommendations
// @route   POST /api/recommend/career
// @access  Private
exports.recommendCareer = async (req, res) => {
    try {
        const { fullName, education, domain, subDomain, marks, state, city, userId } = req.body;

        if (!userId) {
            return res.status(400).json({ success: false, message: 'User ID is required' });
        }

        // Logical Hierarchy Mapping (FIXED & STRUCTURED)

let targetEducation = [];
let nextSteps = [];

if (education === "10th") {
    // After 10th → streams & diploma
    targetEducation = ["11th Science", "11th Commerce", "11th Arts", "Diploma"];

    nextSteps = [
        { name: "11th Science", description: "Best for Engineering, Medical, Research fields" },
        { name: "11th Commerce", description: "Best for Business, Finance, CA" },
        { name: "11th Arts", description: "Best for Law, Design, Humanities" },
        { name: "Diploma", description: "Technical path after 10th (Polytechnic)" }
    ];

} else if (education === "11th Science" || education === "12th Science") {
    // Science → UG careers
    targetEducation = ["Engineering", "Medical", "BSc", "Pharmacy", "Architecture"];

    nextSteps = [
        { name: "Engineering (B.Tech/BE)", description: "Technical career in IT, Core Engineering" },
        { name: "MBBS", description: "Doctor / Medical field" },
        { name: "BSc", description: "Science research & academic fields" },
        { name: "Pharmacy", description: "Medicine & drug industry" }
    ];

} else if (education === "11th Commerce" || education === "12th Commerce") {
    targetEducation = ["BCom", "BBA", "CA", "CS", "Finance"];

    nextSteps = [
        { name: "B.Com", description: "Commerce & accounting field" },
        { name: "BBA", description: "Business & management" },
        { name: "CA", description: "Chartered Accountant (high demand)" },
        { name: "CS", description: "Company Secretary" }
    ];

} else if (education === "11th Arts" || education === "12th Arts") {
    targetEducation = ["BA", "Law", "Design", "Journalism", "Psychology"];

    nextSteps = [
        { name: "BA", description: "Humanities & social sciences" },
        { name: "Law", description: "Legal profession" },
        { name: "Design", description: "Creative career (UI/UX, Fashion)" },
        { name: "Journalism", description: "Media & communication" }
    ];

} else if (["B.Tech", "BE", "BSc"].includes(education)) {
    targetEducation = ["M.Tech", "MBA", "Data Science", "Jobs"];

    nextSteps = [
        { name: "M.Tech", description: "Higher technical specialization" },
        { name: "MBA", description: "Management career" },
        { name: "Data Science", description: "AI & analytics field" },
        { name: "Job", description: "Start professional career" }
    ];

} else if (["BCom", "BBA", "BA"].includes(education)) {
    targetEducation = ["MBA", "MCom", "MA", "Jobs"];

    nextSteps = [
        { name: "MBA", description: "Management & leadership roles" },
        { name: "M.Com", description: "Advanced commerce studies" },
        { name: "MA", description: "Arts specialization" },
        { name: "Job", description: "Enter workforce" }
    ];

} else {
    targetEducation = [education];
    nextSteps = [{ name: education, description: "General career path" }];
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
            const educationMatch = career.educationRequired.some(edu => targetEducation.includes(edu));
            if (educationMatch) score += 20;

            // Marks Match (30 points) - Handle optional marks
            if (marks && marks !== '') {
                const marksMatch = parseFloat(marks) >= career.minMarks;
                if (marksMatch) score += 30;
                else score += 5; // Partial credit for having any marks
            } else {
                // If marks not provided, redistribute or give neutral score
                score += 20; // Default neutral academic score
            }

            return {
                ...career._doc,
                score,
                matchPercent: Math.min(score, 100),
                reason: domainMatch 
                    ? `Strongly aligns with your interest in ${career.domain}.` 
                    : `Alternative path in ${career.domain} based on your profile.`
            };
        });

        // 3. Filter and Sort
        let filteredCareers = scoredCareers.filter(c => c.score >= 50);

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
            careers: sortedCareers, // Compatibility field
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
// @route   GET /api/recommend/college
// @access  Private
exports.recommendCollege = async (req, res) => {
    try {
        const { careerId, city, state, marks } = req.query;

        if (!careerId) {
            return res.status(400).json({ success: false, message: 'Career ID is required' });
        }

        const career = await Career.findById(careerId);
        if (!career) {
            return res.status(404).json({ success: false, message: 'Career not found' });
        }

        const userMarks = parseFloat(marks);
        const relatedCourses = career.relatedCourses || [];

        // Search Strategy:
        // 1. Same City + Courses Match
        // 2. Same State + Courses Match
        // Avoid National/Global colleges

        let query = { coursesOffered: { $in: relatedCourses } };
        
        if (city && state) {
            query.$or = [
                { city: { $regex: new RegExp(`^${city}$`, 'i') } },
                { state: { $regex: new RegExp(`^${state}$`, 'i') } }
            ];
        } else if (city) {
            query.city = { $regex: new RegExp(`^${city}$`, 'i') };
        } else if (state) {
            query.state = { $regex: new RegExp(`^${state}$`, 'i') };
        }

        let colleges = await College.find(query);

        // Categorize and Label
        let labeledColleges = colleges.map(college => {
            let categoryLabel = 'Dream';
            let probability = 'Low';

            if (userMarks >= college.lastCutoff) {
                categoryLabel = 'Safe';
                probability = 'High';
            } else if (userMarks >= college.lastCutoff - 5) {
                categoryLabel = 'Match';
                probability = 'Medium';
            }

            let tier = 'state';
            if (city && college.city.toLowerCase() === city.toLowerCase()) {
                tier = 'city';
            }

            return {
                ...college._doc,
                categoryLabel,
                probability,
                tier
            };
        });

        // Sort: City first, then by category
        labeledColleges.sort((a, b) => {
            if (a.tier === 'city' && b.tier !== 'city') return -1;
            if (a.tier !== 'city' && b.tier === 'city') return 1;
            
            const order = { 'Safe': 0, 'Match': 1, 'Dream': 2 };
            return order[a.categoryLabel] - order[b.categoryLabel];
        });

        // Return top 20
        const finalColleges = labeledColleges.slice(0, 20);

        res.status(200).json({
            success: true,
            count: finalColleges.length,
            data: finalColleges,
            message: finalColleges.some(c => c.tier === 'city') 
                ? `Found top colleges in ${city}.`
                : finalColleges.length > 0 
                    ? `No colleges found in ${city}, showing top options in ${state}.`
                    : `No colleges found in your state for this career.`
        });
    } catch (err) {
        console.error('Recommend College Error:', err);
        res.status(500).json({ success: false, message: err.message });
    }
};
