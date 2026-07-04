const mongoose = require('mongoose');

const collegeSchema = new mongoose.Schema({
    collegeName: {
        type: String,
        required: true
    },
    state: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    coursesOffered: [String],
    lastCutoff: Number,
    fees: String,
    averagePackage: String,
    highestPackage: String,
    placementRate: String,
    website: String,
    description: String
});

module.exports = mongoose.model('College', collegeSchema);
