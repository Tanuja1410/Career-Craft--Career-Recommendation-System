const axios = require('axios');
const jwt = require('jsonwebtoken');

require('dotenv').config();

async function testLogic() {
    try {
        // Generating a mock token since route is protected
        const token = jwt.sign({ id: '64e8b3b78f8cfa2b98e16f3a' }, process.env.JWT_SECRET, { expiresIn: '1h' });
        
        // --- 1. TEST INITIAL CAREER PING (tech ONLY logic) ---
        console.log("==> Test Career Logic (Interest: Technology, Marks: 82)");
        const careerRes = await axios.post('http://localhost:5000/api/recommend/career', {
            userId: '64e8b3b78f8cfa2b98e16f3a',
            fullName: 'Test Strict',
            education: 'Any',
            state: 'Maharashtra',
            city: 'Pune',
            interests: ['Technology'],
            marks: 82
        }, {
            headers: { Authorization: `Bearer ${token}` }
        });

        console.log('Returned Career Count:', careerRes.data.count);
        
        const categories = [...new Set(careerRes.data.data.map(c => c.interestCategory))];
        console.log('Interest Categories Present in Response:', categories);

        if (categories.some(cat => cat !== 'Technology')) {
            console.error("❌ FAILURE: Non-Tech careers found in output.");
        } else {
            console.log("✅ SUCCESS: Only requested interests surfaced.");
        }

        // --- 2. TEST COLLEGE LOGIC (Pune STRICT logic) ---
        if (careerRes.data.count === 0) return console.log("No careers to test colleges with.");
        const careerName = careerRes.data.data[0].careerName;

        console.log(`\n==> Test College Logic querying: ${careerName} for 82% in Pune`);
        const collegeRes = await axios.get(`http://localhost:5000/api/recommend/college?state=Maharashtra&city=Pune&careerName=${careerName}&marks=82`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        const cData = collegeRes.data;
        console.log("Colleges Found:", cData.totalFound);
        console.log("Geographic Scope Rendered:", cData.locationScope);

        // Verify Strict Location Rules
        const allColleges = [...cData.data.city, ...cData.data.state, ...cData.data.others];
        const externalCitiesFound = allColleges.some(c => c.city.toLowerCase() !== 'pune');
        
        if (cData.locationScope === 'city' && externalCitiesFound) {
            console.error("❌ FAILURE: Found non-Pune colleges despite having city scope.");
        } else {
             console.log(`✅ SUCCESS: Location strictly maintained to scope (${cData.locationScope}).`);
        }

        // Verify Strict Cutoff Rules (Should be NO colleges with cutoff > 87)
        const highestCutoff = Math.max(...allColleges.map(c => c.lastCutoff));
        console.log("Highest Cutoff allowed by backend:", highestCutoff);
        
        if (highestCutoff > 87) {
            console.error("❌ FAILURE: Cutoff logic broken. Reached highly unattainable college.");
        } else {
            console.log("✅ SUCCESS: Backend aggressively dropped colleges extending above M+5 ceiling.");
        }

    } catch (e) {
        console.error("Error running test:", e.response ? e.response.data : e.message);
    }
}

testLogic();
