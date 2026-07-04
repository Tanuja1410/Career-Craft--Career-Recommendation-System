const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: '.env' });

const Career = require('./models/Career');
const College = require('./models/College');
const StateCity = require('./models/StateCity');

const { locationData, coreCareers } = require('./coreData');
const missingCareers = require('./missingCareers');
const hierarchicalCareers = require('./hierarchicalCareers');

const uniqueCareersMap = new Map();

[...coreCareers, ...missingCareers, ...hierarchicalCareers].forEach(career => {
    uniqueCareersMap.set(career.careerName, career);
});

const allCareers = Array.from(uniqueCareersMap.values());
console.log(`Prepared ${allCareers.length} unique careers.`);

const generateCollegesForCity = (city, state, cityIndex) => {
    const colleges = [];
    const prefixes = ['National', 'Global', 'Prime', 'Royal', 'State', 'City', 'Apex', 'Pioneer'];
    const prefix = prefixes[cityIndex % prefixes.length];

    colleges.push({
        collegeName: `${city} ${prefix} Institute of Technology`,
        city: city,
        state: state,
        coursesOffered: ['B.Tech', 'BE', 'M.Tech', 'BSc CS', 'BCA', 'Engineering', 'Computer Science', 'Information Technology'],
        averagePackage: `${Math.floor(Math.random() * 5) + 4} - ${Math.floor(Math.random() * 8) + 10} LPA`,
        highestPackage: `${Math.floor(Math.random() * 10) + 15} - ${Math.floor(Math.random() * 20) + 30} LPA`,
        placementRate: `${Math.floor(Math.random() * 15) + 80}%`,
        lastCutoff: Math.floor(Math.random() * 20) + 65,
        website: `https://www.${city.toLowerCase().replace(/[^a-z0-9]/g, '')}-it.edu.in`,
        description: `${city} ${prefix} IT is a premier technical institution.`,
        fees: `₹150,000 - ₹250,000 per year`
    });

    colleges.push({
        collegeName: `${prefix} Medical College ${city}`,
        city: city,
        state: state,
        coursesOffered: ['MBBS', 'BDS', 'B.Pharm', 'B.Sc Nursing', 'Medical'],
        averagePackage: `${Math.floor(Math.random() * 4) + 6} - ${Math.floor(Math.random() * 10) + 12} LPA`,
        highestPackage: `${Math.floor(Math.random() * 15) + 20} - ${Math.floor(Math.random() * 30) + 50} LPA`,
        placementRate: `${Math.floor(Math.random() * 10) + 90}%`,
        lastCutoff: Math.floor(Math.random() * 15) + 80,
        website: `https://www.${city.toLowerCase().replace(/[^a-z0-9]/g, '')}med.ac.in`,
        description: `Top medical center in ${city}.`,
        fees: `₹200,000 - ₹600,000 per year`
    });

    colleges.push({
        collegeName: `${city} Commerce & Law College`,
        city: city,
        state: state,
        coursesOffered: ['B.Com', 'BBA', 'BA LLB', 'LLB', 'BA', 'Commerce', 'Finance', 'Law'],
        averagePackage: `${Math.floor(Math.random() * 3) + 3} - ${Math.floor(Math.random() * 5) + 7} LPA`,
        highestPackage: `${Math.floor(Math.random() * 5) + 10} - ${Math.floor(Math.random() * 15) + 15} LPA`,
        placementRate: `${Math.floor(Math.random() * 20) + 70}%`,
        lastCutoff: Math.floor(Math.random() * 25) + 55,
        website: `https://www.${city.toLowerCase().replace(/[^a-z0-9]/g, '')}comm.edu.in`,
        description: `Excellent commerce education in ${city}.`,
        fees: `₹50,000 - ₹120,000 per year`
    });

    colleges.push({
        collegeName: `${prefix} School of Design ${city}`,
        city: city,
        state: state,
        coursesOffered: ['B.Des', 'BArch', 'Fine Arts', 'Design', 'Architecture', 'Media'],
        averagePackage: `${Math.floor(Math.random() * 4) + 4} - ${Math.floor(Math.random() * 6) + 8} LPA`,
        highestPackage: `${Math.floor(Math.random() * 8) + 12} - ${Math.floor(Math.random() * 15) + 20} LPA`,
        placementRate: `${Math.floor(Math.random() * 15) + 75}%`,
        lastCutoff: Math.floor(Math.random() * 20) + 60,
        website: `https://www.${city.toLowerCase().replace(/[^a-z0-9]/g, '')}design.edu.in`,
        description: `Creative hub in ${city}.`,
        fees: `₹120,000 - ₹300,000 per year`
    });

    return colleges;
};

const seed = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/careercraft');
        console.log('Connected to MongoDB...');

        await StateCity.deleteMany({});
        await StateCity.insertMany(locationData);
        console.log('Seeded locations.');

        await Career.deleteMany({});
        await Career.insertMany(allCareers);
        console.log(`Seeded ${allCareers.length} careers.`);

        await College.deleteMany({});
        let allColleges = [];
        let cityCounter = 0;
        for (const loc of locationData) {
            for (const city of loc.cities) {
                allColleges = allColleges.concat(generateCollegesForCity(city, loc.state, cityCounter));
                cityCounter++;
            }
        }
        await College.insertMany(allColleges);
        console.log(`Seeded ${allColleges.length} colleges.`);

        console.log('Seeding finished successfully!');
        process.exit(0);
    } catch (err) {
        console.error('Seeding error:', err);
        process.exit(1);
    }
};

seed();
