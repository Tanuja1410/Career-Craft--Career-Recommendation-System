const mongoose = require('mongoose');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

async function runDiagnostic() {
    try {
        console.log('--- Connecting to DB ---');
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/careercraft');
        console.log('Connected.');

        const email = 'student@example.com';
        const pass = 'Password123';

        console.log(`\n--- Testing Seeded User: ${email} ---`);
        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            console.log('FAILED: Seeded user not found.');
        } else {
            console.log('User found. Testing matchPassword...');
            const isMatch = await user.matchPassword(pass);
            console.log(`Match result: ${isMatch}`);
            if (!isMatch) {
                console.log('DEBUG: User object from DB:', JSON.stringify(user, null, 2));
                // Check if it hashes again on save if we try to modify something else
                console.log('Attempting to re-save user (no password change)...');
                user.name = 'Updated Student';
                await user.save();
                const isMatchAfterSave = await user.matchPassword(pass);
                console.log(`Match result after re-save: ${isMatchAfterSave}`);
            }
        }

        console.log(`\n--- Testing New User Creation ---`);
        const diagEmail = `diag_${Date.now()}@test.com`;
        const diagPass = 'DiagPass123';
        const newUser = await User.create({
            name: 'Diag User',
            username: `diag_${Date.now()}`,
            email: diagEmail,
            password: diagPass
        });
        console.log('New user created.');

        const foundNew = await User.findOne({ email: diagEmail }).select('+password');
        const matchNew = await foundNew.matchPassword(diagPass);
        console.log(`New User Match result: ${matchNew}`);

        if (!matchNew) {
            console.log('CRITICAL: New user hashing failed comparison.');
        }

        process.exit(0);
    } catch (err) {
        console.error('Diagnostic error:', err);
        process.exit(1);
    }
}

runDiagnostic();
