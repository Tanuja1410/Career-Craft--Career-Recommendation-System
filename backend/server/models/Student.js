const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    fullName: {
        type: String,
        required: true
    },
    education: {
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
    domain: [String], // Replaced interests with domain for consistency
    interests: [String], // Keep for backward compatibility if needed
    marks: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    },
    recommendedCareers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Career'
    }],
    searchHistory: [{
        date: { type: Date, default: Date.now },
        profile: Object,
        careers: [mongoose.Schema.Types.Mixed]
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Student', studentSchema);
