const mongoose = require('mongoose');

const careerSchema = new mongoose.Schema({
    careerName: {
        type: String,
        required: true,
        unique: true
    },
    domain: {
        type: String,
        required: true
    },
    subDomain: {
        type: String,
        required: true
    },
    educationRequired: {
        type: [String],
        required: true
    },
    minMarks: {
        type: Number,
        default: 0
    },
    description: {
        type: String,
        required: true
    },
    characteristics: [String],
    requiredSkills: [String],
    branches: [String],
    roles: [String],
    advantages: [String],
    disadvantages: [String],
    salary: String,
    futureScope: String,
    relatedCourses: [String] // Used to match with college courses
});

module.exports = mongoose.model('Career', careerSchema);
