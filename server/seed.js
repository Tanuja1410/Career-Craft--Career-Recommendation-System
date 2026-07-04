const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: '.env' });

const Career = require('./models/Career');
const College = require('./models/College');
const StateCity = require('./models/StateCity');

const { locationData, coreCareers } = require('./coreData');
const missingCareers = require('./missingCareers');
const hierarchicalCareers = require('./hierarchicalCareers');

// Combine all careers
const allCareers = [...coreCareers, ...missingCareers, ...hierarchicalCareers];

// Helper to generate comprehensive colleges for a given city
const generateCollegesForCity = (city, state, cityIndex) => {
    const colleges = [];

    // Prefix modifier to make names look slightly different per city
    const prefixes = ['National', 'Global', 'Prime', 'Royal', 'State', 'City', 'Apex', 'Pioneer'];
    const prefix = prefixes[cityIndex % prefixes.length];

    // 1. Engineering & Technology College
    colleges.push({
        collegeName: `${city} ${prefix} Institute of Technology`,
        city: city,
        state: state,
        coursesOffered: ['B.Tech', 'BE', 'M.Tech', 'BSc CS', 'BCA', 'Engineering', 'Computer Science', 'Information Technology'],
        averagePackage: `${Math.floor(Math.random() * 5) + 4} - ${Math.floor(Math.random() * 8) + 10} LPA`,
        highestPackage: `${Math.floor(Math.random() * 10) + 15} - ${Math.floor(Math.random() * 20) + 30} LPA`,
        placementRate: `${Math.floor(Math.random() * 15) + 80}%`, // 80-95%
        lastCutoff: Math.floor(Math.random() * 20) + 65, // 65-85
        website: `https://www.${city.toLowerCase().replace(/[^a-z0-9]/g, '')}-it.edu.in`,
        description: `${city} ${prefix} IT is a premier technical institution known for its high placement rates and state-of-the-art research laboratories. It offers a diverse range of engineering programs with strong industry ties.`,
        fees: `₹150,000 - ₹250,000 per year`
    });

    // 2. Medical, Pharmacy & Health College
    colleges.push({
        collegeName: `${prefix} Medical College & Hospital ${city}`,
        city: city,
        state: state,
        coursesOffered: ['MBBS', 'BDS', 'B.Pharm', 'B.Sc Nursing', 'Medical', 'Pharmacy', 'Nursing', 'Physiotherapy', 'Surgery', 'Pediatrics'],
        averagePackage: `${Math.floor(Math.random() * 4) + 6} - ${Math.floor(Math.random() * 10) + 12} LPA`,
        highestPackage: `${Math.floor(Math.random() * 15) + 20} - ${Math.floor(Math.random() * 30) + 50} LPA`,
        placementRate: `${Math.floor(Math.random() * 10) + 90}%`, // 90-100%
        lastCutoff: Math.floor(Math.random() * 15) + 80, // 80-95
        website: `https://www.${city.toLowerCase().replace(/[^a-z0-9]/g, '')}medical.ac.in`,
        description: `This medical center stands as a pillar of excellence in health education and clinical research in ${city}. It provides students with hands-on experience in one of the state's busiest hospitals.`,
        fees: `₹200,000 - ₹600,000 per year`
    });

    // 3. Commerce, Finance, Arts, and Law College
    colleges.push({
        collegeName: `${city} College of Commerce, Arts & Law`,
        city: city,
        state: state,
        coursesOffered: ['B.Com', 'BBA', 'BA LLB', 'LLB', 'BA', 'M.Com', 'Commerce', 'Accounting', 'Finance', 'Law', 'Business Administration', 'Economics', 'Management', 'Legal Studies', 'Criminology', 'Corporate Law'],
        averagePackage: `${Math.floor(Math.random() * 3) + 3} - ${Math.floor(Math.random() * 5) + 7} LPA`,
        highestPackage: `${Math.floor(Math.random() * 5) + 10} - ${Math.floor(Math.random() * 15) + 15} LPA`,
        placementRate: `${Math.floor(Math.random() * 20) + 70}%`, // 70-90%
        lastCutoff: Math.floor(Math.random() * 25) + 55, // 55-80
        website: `https://www.${city.toLowerCase().replace(/[^a-z0-9]/g, '')}commerce.edu.in`,
        description: `Dedicated to fostering leaders in business and law, this college offers specialized certifications alongside degree programs to ensure students are corporate-ready from day one.`,
        fees: `₹50,000 - ₹120,000 per year`
    });

    // 4. Design, Media, Architecture and Sports College
    colleges.push({
        collegeName: `${prefix} School of Design, Media & Architecture ${city}`,
        city: city,
        state: state,
        coursesOffered: ['B.Des', 'BArch', 'B.Sc Animation', 'Fine Arts', 'Design', 'Architecture', 'Animation', 'Media', 'Mass Communication', 'Journalism', 'Photography', 'Sports', 'Physical Education', 'Sports Management'],
        averagePackage: `${Math.floor(Math.random() * 4) + 4} - ${Math.floor(Math.random() * 6) + 8} LPA`,
        highestPackage: `${Math.floor(Math.random() * 8) + 12} - ${Math.floor(Math.random() * 15) + 20} LPA`,
        placementRate: `${Math.floor(Math.random() * 15) + 75}%`, // 75-90%
        lastCutoff: Math.floor(Math.random() * 20) + 60, // 60-80
        website: `https://www.${city.toLowerCase().replace(/[^a-z0-9]/g, '')}design.edu.in`,
        description: `School of ${prefix} is the creative hub of ${city}, offering futuristic curriculum in design and architecture. Students benefit from frequent international guest lectures and industry projects.`,
        fees: `₹120,000 - ₹300,000 per year`
    });

    return colleges;
};

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/careercraft');
        console.log('MongoDB connected for seeding...');

        // 1. Seed StateCity
        console.log('Clearing old states...');
        await StateCity.deleteMany({});
        console.log('Seeding States and Cities...');
        await StateCity.insertMany(locationData);
        console.log(`Seeded ${locationData.length} states.`);

        // 2. Seed Careers
        console.log('Clearing old careers...');
        await Career.deleteMany({});
        console.log('Seeding Careers...');
        await Career.insertMany(allCareers);
        console.log(`Seeded ${allCareers.length} careers.`);

        // 3. Seed Colleges
        console.log('Clearing old colleges...');
        await College.deleteMany({});
        console.log('Generating and Seeding Colleges...');
        
        let allColleges = [];
        let cityCounter = 0;

        // Generate 4 targeted colleges for every single city in our data
        for (const loc of locationData) {
            for (const city of loc.cities) {
                const cityColleges = generateCollegesForCity(city, loc.state, cityCounter);
                allColleges = allColleges.concat(cityColleges);
                cityCounter++;
            }
        }
        
        await College.insertMany(allColleges);
        console.log(`Seeded ${allColleges.length} colleges across ${cityCounter} cities.`);

        console.log('\n✅ Seeding complete!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
};

seedDB();
