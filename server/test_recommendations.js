const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const { recommendCollege } = require('./controllers/recommendation');

const runTest = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected for testing...');

        const req = {
            query: {
                marks: 80,
                state: 'Maharashtra',
                city: 'Kolhapur',
                careerName: 'Software Engineer' // TKIET, KIT, DY Patil, SGI apply
            }
        };

        const res = {
            status: (code) => ({
                json: (data) => {
                    console.log(`\n\n=== RESULT FOR KOLHAPUR [Marks: 80] ===`);
                    console.log(`Status Code: ${code}`);
                    console.log(`Success: ${data.success}`);
                    console.log(`Total Found: ${data.totalFound}`);
                    console.log(`City Matches (${data.data.city.length}):`);
                    data.data.city.forEach(c => console.log(`  - [${c.categoryLabel}] ${c.collegeName} (Cutoff: ${c.lastCutoff}, Placements: ${c.placementRate}) -> ${c.averagePackage} | ${c.highestPackage}`));
                    
                    console.log(`\nState Matches (${data.data.state.length}):`);
                    data.data.state.forEach(c => console.log(`  - ${c.collegeName}`));

                    console.log(`\nOther Matches (${data.data.others.length}):`);
                    data.data.others.forEach(c => console.log(`  - ${c.collegeName}`));
                }
            })
        };

        await recommendCollege(req, res);

        console.log("\n\n=== RESULT FOR defense ===");
        const reqDefense = {
            query: {
                marks: 60,
                state: 'Maharashtra',
                city: 'Pune',
                careerName: 'NDA Officer' // NDA Academy explicitly lists this
            }
        };

        await recommendCollege(reqDefense, res);

        mongoose.disconnect();

    } catch(err) {
        console.error(err);
    }
}

runTest();
