import json

states_cities = {
    "Maharashtra": ["Pune", "Mumbai", "Kolhapur", "Nagpur", "Nashik", "Aurangabad", "Solapur"],
    "Karnataka": ["Bangalore", "Mysore", "Mangalore", "Hubli", "Belgaum"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli"],
    "Delhi": ["New Delhi"],
    "Telangana": ["Hyderabad", "Warangal", "Nizamabad"],
    "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
    "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota"]
}

domains = [
    'Software Development', 'AI/ML', 'Data Science', 'Cybersecurity',
    'Doctor', 'Pharmacy', 'Nursing',
    'Finance', 'Accounting', 'Business',
    'Design', 'Psychology', 'Journalism',
    'UPSC', 'MPSC', 'SSC',
    'Army', 'Navy', 'Air Force',
    'Law', 'Education', 'Sports', 'Hospitality', 'Animation', 'Entrepreneurship'
]

education_levels = ['10th', '12th Science', '12th Commerce', '12th Arts', 'B.Tech / BE', 'B.Com', 'BBA', 'BA', 'BSc', 'M.Tech', 'MBA', 'M.Com', 'MA', 'MSc']

colleges = []
# Generate 120 colleges
college_idx = 1
for state, cities in states_cities.items():
    for city in cities:
        for i in range(2 + (len(cities) % 3)): # 2-3 colleges per city minimum
            colleges.append({
                "collegeName": f"Institute of Excellence {city} - {i+1}",
                "state": state,
                "city": city,
                "coursesOffered": ["Software Development", "Finance", "Business", "MBBS", "Architecture"],
                "lastCutoff": 70 + (college_idx % 25),
                "fees": f"{1 + (college_idx % 5)} Lakh/year",
                "averagePackage": f"{4 + (college_idx % 8)} LPA",
                "highestPackage": f"{10 + (college_idx % 20)} LPA",
                "placementRate": f"{70 + (college_idx % 25)}%",
                "rating": round(3.5 + ((college_idx % 15) / 10), 1),
                "description": f"A rapidly growing institute in {city}, offering substantial programs and good growth."
            })
            college_idx += 1

# Generate careers (25 domains = 25+ careers)
careers = []
for domain in domains:
    careers.append({
        "careerName": f"Professional {domain} Specialist",
        "educationRequired": ["Any"] if domain not in ['Doctor', 'Engineering'] else ["12th Science", 'B.Tech / BE'],
        "domain": domain,
        "minMarks": 50,
        "description": f"A specialized career focusing on advanced {domain} and industry principles.",
        "requiredSkills": ["Analytical Thinking", "Communication", f"{domain} Fundamentals"],
        "branches": [f"Core {domain}", f"Applied {domain}", f"Advanced {domain}"],
        "roles": [f"Junior {domain} Exec", f"Senior {domain} Manager"],
        "advantages": ["High growth", "Demand expanding"],
        "disadvantages": ["Competitive", "Requires continuous learning"],
        "salary": "6-15 LPA",
        "futureScope": "Highly promising in the upcoming decade."
    })

seed_script = f"""const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Career = require('./models/Career');
const College = require('./models/College');

const careers = {json.dumps(careers, indent=4)};
const colleges = {json.dumps(colleges, indent=4)};

const seedDB = async () => {{
    try {{
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/careercraft');
        console.log('MongoDB connected...');

        await Career.deleteMany({{}});
        await College.deleteMany({{}});
        console.log('Cleared existing careers and colleges...');

        const insertedCareers = await Career.insertMany(careers);
        const insertedColleges = await College.insertMany(colleges);

        console.log(`✅ Inserted ${{insertedCareers.length}} detailed careers`);
        console.log(`✅ Inserted ${{insertedColleges.length}} graded colleges`);
        console.log('🎉 Database scaled specifically for Multi-City processing successfully!');

        mongoose.disconnect();
    }} catch (err) {{
        console.error('Error seeding database:', err.message);
        process.exit(1);
    }}
}};

seedDB();
"""

with open("d:/career_craft/server/seed.js", "w", encoding="utf-8") as f:
    f.write(seed_script)

print("seed.js successfully generated!")
