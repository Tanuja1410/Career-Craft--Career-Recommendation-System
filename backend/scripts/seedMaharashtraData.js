const mongoose = require('mongoose');
const Career = require('../server/models/Career');
const College = require('../server/models/College');
require('dotenv').config({ path: '../server/.env' });

const districts = [
    "Ahmednagar", "Akola", "Amravati", "Beed", "Bhandara", "Buldhana", 
    "Chandrapur", "Chhatrapati Sambhajinagar", "Dhule", "Gadchiroli", 
    "Gondia", "Hingoli", "Jalgaon", "Jalna", "Kolhapur", "Latur", 
    "Mumbai City", "Mumbai Suburban", "Nagpur", "Nanded", "Nandurbar", 
    "Nashik", "Dharashiv", "Palghar", "Parbhani", "Pune", "Raigad", 
    "Ratnagiri", "Sangli", "Satara", "Sindhudurg", "Solapur", "Thane", 
    "Wardha", "Washim", "Yavatmal"
];

const careers = [
    {
        careerName: "11th Science",
        domain: "Technology",
        subDomain: "Science",
        educationRequired: ["10th"],
        minMarks: 0,
        description: "Standard higher secondary education focusing on Physics, Chemistry, and Mathematics/Biology.",
        relatedCourses: ["11th Science", "Science Stream"],
        salary: "N/A (Student Phase)",
        futureScope: "Entry to Engineering, Medical, and Pure Sciences."
    },
    {
        careerName: "11th Commerce",
        domain: "Business",
        subDomain: "Commerce",
        educationRequired: ["10th"],
        minMarks: 0,
        description: "Higher secondary education focusing on Accounting, Economics, and Business Studies.",
        relatedCourses: ["11th Commerce", "Commerce Stream"],
        salary: "N/A (Student Phase)",
        futureScope: "Entry to CA, CS, MBA, and Finance."
    },
    {
        careerName: "11th Arts",
        domain: "Arts & Design",
        subDomain: "Humanities",
        educationRequired: ["10th"],
        minMarks: 0,
        description: "Higher secondary education focusing on History, Political Science, and Psychology.",
        relatedCourses: ["11th Arts", "Arts Stream"],
        salary: "N/A (Student Phase)",
        futureScope: "Entry to Law, Design, and Social Sciences."
    },
    {
        careerName: "Diploma in Engineering (Polytechnic)",
        domain: "Engineering",
        subDomain: "Technical",
        educationRequired: ["10th"],
        minMarks: 35,
        description: "3-year technical diploma after 10th grade providing hands-on engineering skills.",
        relatedCourses: ["Diploma in Mechanical", "Diploma in Civil", "Diploma in Computer"],
        salary: "15,000 - 25,000 / month",
        futureScope: "Direct entry to 2nd year B.Tech or junior engineer roles."
    },
    {
        careerName: "Software Engineer",
        domain: "Technology",
        subDomain: "IT",
        educationRequired: ["12th Science", "B.Tech", "BE", "BSc"],
        minMarks: 60,
        description: "Design and develop software applications and systems.",
        relatedCourses: ["B.Tech CS", "BE IT", "BSc Computer Science"],
        salary: "5 - 15 LPA",
        futureScope: "High demand in AI, Cloud, and Software industry."
    }
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/career_craft');
        console.log("Connected to MongoDB...");

        // Clear existing data (Optional: Be careful with this)
        // await Career.deleteMany({});
        // await College.deleteMany({});

        // Seed Careers
        for (const career of careers) {
            await Career.findOneAndUpdate({ careerName: career.careerName }, career, { upsert: true, new: true });
        }
        console.log("Careers seeded.");

        // Seed Colleges for each district
        const collegeTemplates = [
            { name: "Government Polytechnic", course: "Diploma in Mechanical", type: "Technical" },
            { name: "City Junior College of Science", course: "11th Science", type: "Junior College" },
            { name: "Modern Commerce Academy", course: "11th Commerce", type: "Commerce" },
            { name: "District Arts & Science College", course: "11th Arts", type: "Arts" },
            { name: "Institute of Technology", course: "B.Tech CS", type: "Engineering" }
        ];

        let collegeCount = 0;
        for (const district of districts) {
            for (const template of collegeTemplates) {
                const college = {
                    collegeName: `${district} ${template.name}`,
                    state: "Maharashtra",
                    city: district,
                    coursesOffered: [template.course],
                    lastCutoff: Math.floor(Math.random() * 40) + 50,
                    fees: "₹10,000 - ₹80,000",
                    averagePackage: "₹3 LPA",
                    highestPackage: "₹8 LPA",
                    placementRate: "85%",
                    website: `https://www.${district.toLowerCase().replace(' ', '')}college.edu`,
                    description: `A leading ${template.type} institution in ${district} district.`
                };
                await College.findOneAndUpdate({ collegeName: college.collegeName }, college, { upsert: true });
                collegeCount++;
            }
        }
        console.log(`Successfully seeded ${collegeCount} colleges across 36 districts.`);

        process.exit();
    } catch (err) {
        console.error("Seeding error:", err);
        process.exit(1);
    }
};

seedData();
