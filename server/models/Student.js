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
        enum: ['10th', '12th Science', '12th Commerce', '12th Arts', 'B.Tech / BE', 'B.Com', 'BBA', 'BA', 'BSc', 'M.Tech', 'MBA', 'M.Com', 'MA', 'MSc'],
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
    domain: {
        type: String,
        required: true
    },
    subDomain: {
        type: String
    },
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
        profile: {
            education: String,
            marks: Number,
            domain: [String],
            subDomain: [String],
            state: String,
            city: String
        },
        careers: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Career'
        }],
        selectedCareer: String, // Career name for which colleges were fetched
        colleges: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'College'
        }]
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Student', studentSchema);
