const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Career = require('./models/Career');
const College = require('./models/College');
const StateCity = require('./models/StateCity');
const User = require('./models/User');

dotenv.config();

const statesAndCities = [
    { state: "Maharashtra", cities: ["Mumbai", "Pune", "Nagpur", "Kolhapur"] },
    { state: "Karnataka", cities: ["Bangalore"] },
    { state: "Tamil Nadu", cities: ["Chennai"] },
    { state: "Delhi", cities: ["Delhi"] },
    { state: "Telangana", cities: ["Hyderabad"] }
];

const generatedCareers = [
    {
        careerName: "Data Scientist",
        domain: "Technology",
        subDomain: "Data Science",
        educationRequired: ["12th Science", "B.Tech", "BSc", "MSc", "Any"],
        minMarks: 65,
        description: "A Data Scientist analyzes complex data to help organizations make better decisions. They use statistical methods, machine learning algorithms, and data visualization tools to extract insights from structured and unstructured data. This career has grown rapidly due to digital transformation and big data technologies.",
        characteristics: ["Strong analytical thinking", "Problem-solving mindset", "Curiosity and research-oriented approach", "Attention to detail"],
        requiredSkills: ["Python/R programming", "Machine Learning", "Statistics", "Data Visualization", "Communication skills"],
        branches: ["Machine Learning", "Business Analytics", "Data Engineering", "AI Research"],
        roles: ["Data Analyst", "Machine Learning Engineer", "Business Intelligence Analyst", "AI Engineer"],
        advantages: ["High salary packages", "Growing demand worldwide", "Opportunities in multiple industries", "Flexible work environment"],
        disadvantages: ["Requires continuous learning", "Complex problem-solving", "High competition"],
        averageSalary: "₹6–20 LPA",
        highestSalary: "₹40+ LPA",
        futureScope: "Extremely high demand due to AI and big data growth",
        whyThisCareer: "Based on your interest in data and analytical problem-solving skills, this career highly suits your profile.",
        relatedCourses: ["Engineering", "Computer Science", "Information Technology", "AI & ML", "Data Science"]
    },
    {
        careerName: "Machine Learning Engineer",
        domain: "Technology",
        subDomain: "AI",
        educationRequired: ["B.Tech", "M.Tech", "Any"],
        minMarks: 70,
        description: "Machine Learning Engineers design and build AI models and intelligent systems. They create algorithms capable of learning from and making predictions based on data, heavily influencing industries from healthcare to finance.",
        characteristics: ["Visionary", "Mathematical", "Persistent", "Detail-oriented"],
        requiredSkills: ["Deep Learning", "PyTorch/TensorFlow", "NLP", "Python", "Cloud Computing"],
        branches: ["AI Research", "Computer Vision", "Natural Language Processing", "Robotics"],
        roles: ["ML Engineer", "AI Researcher", "Algorithm Developer", "Data Scientist"],
        advantages: ["Top-tier salaries", "Cutting-edge work", "Huge global demand", "High impact"],
        disadvantages: ["High mathematical complexity", "Rapid skill obsolescence", "Research heavy"],
        averageSalary: "₹12–25 LPA",
        highestSalary: "₹60+ LPA",
        futureScope: "Unstoppable Growth in AI integration across all business sectors.",
        whyThisCareer: "Perfect for a highly analytical mind seeking cutting-edge technological challenges.",
        relatedCourses: ["Engineering", "Computer Science", "Information Technology", "AI & ML"]
    },
    {
        careerName: "Full Stack Developer",
        domain: "Technology",
        subDomain: "Software Development",
        educationRequired: ["B.Tech", "BSc CS", "BCA", "Any"],
        minMarks: 60,
        description: "Full Stack Developers build both front-end and back-end components of web applications. They are capable of understanding databases, building user-facing websites, and working with clients during the planning phase of projects.",
        characteristics: ["Logical", "Patient", "Detail Oriented", "Creative problem solver"],
        requiredSkills: ["React/Angular", "Node.js/Django", "MongoDB/SQL", "REST APIs", "System Design"],
        branches: ["Web Development", "Software Engineering", "UI/UX Integrated Dev"],
        roles: ["Frontend Dev", "Backend Dev", "Tech Lead", "Architect"],
        advantages: ["High pay", "Remote work flexibility", "High global demand", "Creative freedom"],
        disadvantages: ["Long hours during deployment", "Continuous learning needed as frameworks evolve"],
        averageSalary: "₹6–18 LPA",
        highestSalary: "₹35+ LPA",
        futureScope: "Very High as every business continues to expand digital presence.",
        whyThisCareer: "Ideal if you enjoy building things from scratch and seeing immediate visual and functional results.",
        relatedCourses: ["Engineering", "Computer Science", "Information Technology", "BCA", "Web Development"]
    },
    {
        careerName: "Cybersecurity Analyst",
        domain: "Technology",
        subDomain: "Cybersecurity",
        educationRequired: ["B.Tech", "B.Sc IT", "BCA"],
        minMarks: 60,
        description: "Cybersecurity Analysts protect organizations from digital threats and data breaches. They monitor networks for security incidents, investigate violations, and install protective measures like firewalls and data encryption programs.",
        characteristics: ["Vigilant", "Ethical", "Detail-oriented", "Stress-resistant"],
        requiredSkills: ["Ethical Hacking", "Networking", "SIEM tools", "Security analysis", "Cryptography"],
        branches: ["Network Security", "Cloud Security", "Penetration Testing", "Digital Forensics"],
        roles: ["Security Analyst", "Penetration Tester", "Chief Information Security Officer (CISO)"],
        advantages: ["Extremely high demand", "Job stability", "Critical strategic role", "Excellent pay"],
        disadvantages: ["High stress environments", "Always on-call for emergencies", "Constant upskilling required"],
        averageSalary: "₹7–18 LPA",
        highestSalary: "₹40+ LPA",
        futureScope: "Exponential growth as cyber threats and ransomwares increase globally.",
        whyThisCareer: "Great if you enjoy defensive strategy, puzzle-solving, and protecting critical infrastructure.",
        relatedCourses: ["Engineering", "Cyber Security", "Computer Science", "Information Technology"]
    },
    {
        careerName: "Cloud Solutions Architect",
        domain: "Technology",
        subDomain: "Cloud Computing",
        educationRequired: ["B.Tech", "MCA", "Any"],
        minMarks: 60,
        description: "Cloud Architects design and manage large-scale cloud infrastructure for enterprise clients. They oversee cloud computing strategies, cloud adoption, application design, and cloud management and monitoring using platforms like AWS, Azure, or GCP.",
        characteristics: ["Strategist", "Analytical", "Systems thinker", "Big-picture oriented"],
        requiredSkills: ["AWS/Azure/GCP", "Kubernetes", "Docker", "Terraform", "Networking"],
        branches: ["Cloud Engineering", "DevOps", "Site Reliability Engineering (SRE)"],
        roles: ["Cloud Architect", "DevOps Engineer", "Cloud Infrastructure Manager"],
        advantages: ["Elite pay", "Remote-first culture", "Future-proof career", "High corporate impact"],
        disadvantages: ["Expensive and tough certifications", "High pressure during system outages"],
        averageSalary: "₹12–25 LPA",
        highestSalary: "₹55+ LPA",
        futureScope: "Massive – all data and services are migrating to cloud native architectures.",
        whyThisCareer: "Suits profiles interested in infrastructure scale, big-picture tech architecture, and system reliability.",
        relatedCourses: ["Engineering", "Computer Science", "Information Technology", "Cloud Computing"]
    },
    // Medical
    {
        careerName: "General Surgeon (MBBS/MS)",
        domain: "Medical",
        subDomain: "Surgery",
        educationRequired: ["12th Science", "MBBS"],
        minMarks: 85,
        description: "Surgeons perform operations on patients to treat injuries, diseases, and deformities. They are highly trained medical professionals who must make critical decisions quickly and accurately, often leading surgical teams in high-stress environments.",
        characteristics: ["Steady hands", "Calm under pressure", "Decisive", "High stamina", "Compassionate"],
        requiredSkills: ["Surgical technique", "Anatomy", "Patient management", "Quick reflex decision-making", "Post-op care"],
        branches: ["General Surgery", "Orthopedics", "Cardio Surgery", "Neuro Surgery"],
        roles: ["Consultant Surgeon", "Lead Surgeon", "Head of Department (Surgery)"],
        advantages: ["Expert status", "High earnings", "Universal critical need", "Highly rewarding saving lives"],
        disadvantages: ["Physical fatigue", "10+ years of rigorous training", "Extreme emotional stress"],
        averageSalary: "₹15–30 LPA",
        highestSalary: "₹80+ LPA",
        futureScope: "Constant High Need; integration of robotic surgery is evolving the field.",
        whyThisCareer: "If you have a passion for biology, helping people directly, and thrive in high-pressure execution environments.",
        relatedCourses: ["Medical", "MBBS", "Surgery", "Healthcare"]
    },
    {
        careerName: "Psychiatrist",
        domain: "Medical",
        subDomain: "Mental Health",
        educationRequired: ["12th Science", "MBBS"],
        minMarks: 75,
        description: "Psychiatrists are medical doctors who diagnose and treat mental health disorders. They combine psychotherapy, psychoanalysis, and medication to treat complex cognitive and behavioral issues in patients ranging from children to seniors.",
        characteristics: ["Empathetic", "Patient listener", "Non-judgmental", "Observant", "Analytical"],
        requiredSkills: ["Mental health diagnosis", "Therapy techniques", "Pharmacology", "Crisis management"],
        branches: ["Clinical Psychiatry", "Child Psychiatry", "Addiction Medicine", "Geriatric Psychiatry"],
        roles: ["Consultant Psychiatrist", "Medical Counselor", "Mental Health Department Lead"],
        advantages: ["Growing societal acceptance and field expansion", "High pay", "Intellectual depth"],
        disadvantages: ["Secondary trauma risk", "Burnout", "Slow patient recovery processes"],
        averageSalary: "₹10–25 LPA",
        highestSalary: "₹50+ LPA",
        futureScope: "Mental Health Awareness is driving extremely high demand for professionals.",
        whyThisCareer: "Perfect for those deeply interested in human behavior, psychology, and holistic well-being.",
        relatedCourses: ["Medical", "MBBS", "Psychology", "Healthcare"]
    },
    // Finance
    {
        careerName: "Investment Banker",
        domain: "Finance",
        subDomain: "Investment Banking",
        educationRequired: ["MBA", "CA", "CFA", "Any"],
        minMarks: 75,
        description: "Investment Bankers advise corporations, governments, and high-net-worth individuals on capital raising, mergers and acquisitions (M&A), and strategic financial planning. It is a highly competitive and intense field heavily reliant on financial modeling.",
        characteristics: ["Ambitious", "Efficient", "Numbers-driven", "High stress-tolerance", "Persuasive"],
        requiredSkills: ["Financial modelling", "M&A strategy", "Advanced Excel", "Due diligence", "Client presentations"],
        branches: ["Mergers & Acquisitions", "Underwriting", "Private Equity", "Venture Capital"],
        roles: ["Investment Analyst", "Associate", "Vice President", "Managing Director"],
        advantages: ["Elite pay scales", "Prestige", "Rapid learning and corporate exposure"],
        disadvantages: ["80+ hour work weeks", "Extreme stress", "High risk of burnout"],
        averageSalary: "₹15–40 LPA",
        highestSalary: "₹1 CPA+",
        futureScope: "Always high demand in global financial hubs as corporations constantly seek growth/capital.",
        whyThisCareer: "Suits highly ambitious individuals who love finance, strategy, and thrive in competitive corporate ladders.",
        relatedCourses: ["Finance", "Commerce", "Business Administration", "Economics"]
    },
    {
        careerName: "Chartered Accountant (CA)",
        domain: "Finance",
        subDomain: "Accounting",
        educationRequired: ["12th Commerce", "B.Com", "Any"],
        minMarks: 60,
        description: "Chartered Accountants manage corporate auditing, taxation, financial reporting, and compliance. They are the backbone of corporate transparency and financial health, holding statutory powers to sign off on official balance sheets.",
        characteristics: ["Honest", "Mathematical", "Methodical", "Ethical", "Detail-focused"],
        requiredSkills: ["Statutory Audit", "Taxation laws (GST/Income Tax)", "Financial analysis", "Corporate Law", "ERP systems"],
        branches: ["Tax Advisory", "Audit & Assurance", "Corporate Finance", "Management Consulting"],
        roles: ["Statutory Auditor", "Chief Financial Officer (CFO)", "Tax Expert", "Finance Manager"],
        advantages: ["Elite status in India", "Unlimited earning potential in practice", "Always in demand"],
        disadvantages: ["Very difficult qualification exams", "Years of rigorous articleship", "High volume during tax seasons"],
        averageSalary: "₹8–20 LPA",
        highestSalary: "₹60+ LPA",
        futureScope: "Constant High Demand due to growing economy, startups, and stricter financial compliance.",
        whyThisCareer: "Ideal for numeric, methodical minds who value prestige, job security, and deep financial expertise.",
        relatedCourses: ["Commerce", "Accounting", "Finance", "Business Administration"]
    },
    // Law
    {
        careerName: "Corporate Lawyer",
        domain: "Law",
        subDomain: "Corporate Law",
        educationRequired: ["BA LLB", "BBA LLB", "Any"],
        minMarks: 60,
        description: "Corporate Lawyers advise companies on their legal rights, obligations, and duties. They handle contracts, mergers and acquisitions, intellectual property, and ensure the company operations comply with all local and international laws.",
        characteristics: ["Strategic thinker", "Hardworking", "Analytical", "Articulate", "Detail-oriented"],
        requiredSkills: ["Contract drafting", "M&A laws", "Negotiation", "Due diligence", "Corporate governance"],
        branches: ["M&A Practice", "Dispute Resolution", "Regulatory Compliance", "Intellectual Property"],
        roles: ["Legal Counsel", "Senior Associate", "Law Firm Partner", "General Counsel"],
        advantages: ["Elite pay at top law firms", "Global practice possibilities", "Intellectually stimulating"],
        disadvantages: ["Extremely long working hours", "Intense research and reading", "High pressure deadlines"],
        averageSalary: "₹10–25 LPA",
        highestSalary: "₹70+ LPA",
        futureScope: "Growing rapidly as international businesses expand into India and startups require legal scaling.",
        whyThisCareer: "Perfect if you have strong analytical reading skills, debate logic, and an interest in corporate mechanics.",
        relatedCourses: ["Law", "Corporate Law", "Legal Studies", "LLB"]
    },
    // Design
    {
        careerName: "UI/UX Designer",
        domain: "Design",
        subDomain: "Product Design",
        educationRequired: ["B.Des", "Any"],
        minMarks: 50,
        description: "UI/UX Designers create engaging, intuitive user interfaces and user experiences for digital products. They bridge the gap between human psychology and software, ensuring that websites and mobile apps are easy to navigate and aesthetically pleasing.",
        characteristics: ["Empathetic", "Creative", "User-focused", "Visual thinker", "Iterative"],
        requiredSkills: ["Figma/Sketch", "Prototyping", "User Research", "Wireframing", "Interaction Design"],
        branches: ["Product Design", "UX Research", "Interaction Design", "Design Systems"],
        roles: ["Lead Product Designer", "UX Researcher", "UI Designer", "Design Director"],
        advantages: ["High demand in tech", "Creative and technical blend", "Excellent remote work opportunities"],
        disadvantages: ["Subjective feedback from clients", "Constant iteration cycles", "Design trend fatigue"],
        averageSalary: "₹8–20 LPA",
        highestSalary: "₹45+ LPA",
        futureScope: "Top Growth Career as user experience has become the primary differentiator for digital products.",
        whyThisCareer: "If you have an eye for aesthetics and deeply care about how people interact with technology.",
        relatedCourses: ["Design", "Computer Science", "Fine Arts", "Human Computer Interaction", "Web Development"]
    }
];

// Helper to expand careers up to 50 using base templates
const expandCareers = () => {
    let base = [...generatedCareers];
    const techTitles = ["DevOps Engineer", "Cloud Security Expert", "Blockchain Developer", "Mobile App Dev (iOS/Android)", "Data Engineer", "Game Developer", "QA Automation Engineer", "Platform Engineer", "Site Reliability Engineer", "BI Analyst"];
    const techRoles = techTitles.map(t => ({
        ...base[0], careerName: t, subDomain: "IT/Tech", description: `A specialized tech career focusing on ${t}. They ensure software quality, infrastructure stability, and scalable deployment using modern tools and architectures. As digital reliance grows, their role has become crucial.`,
        relatedCourses: ["Engineering", "Computer Science", "Information Technology", "BCA"], requiredSkills: ["Coding", "System Design", "Cloud Basics", "Problem Solving"]
    }));

    const medTitles = ["Dentist (BDS)", "Pharmacist", "Physiotherapist", "Radiologist", "Biomedical Researcher", "Nutritionist/Dietitian", "Anesthesiologist", "Pediatrician", "Orthopedic Surgeon", "Neurologist"];
    const medRoles = medTitles.map(t => ({
        ...base[5], careerName: t, subDomain: "Healthcare", description: `A specialized healthcare professional focusing on ${t}. They diagnose, treat, and care for patients, utilizing extensive medical knowledge and advanced diagnostic tools to improve quality of life and longevity.`,
        relatedCourses: ["Medical", "Healthcare", "Surgery", "Pharmacy", "MBBS"], requiredSkills: ["Diagnosis", "Patient Care", "Medical Knowledge", "Empathy"]
    }));

    const bizTitles = ["Marketing Manager", "HR Director", "Supply Chain Expert", "Business Analyst", "Wealth Manager", "Actuary", "Stock Broker", "E-commerce Manager", "Product Manager", "Operations Head"];
    const bizRoles = bizTitles.map(t => ({
        ...base[7], careerName: t, subDomain: "Business/Management", description: `A vital corporate role focusing on ${t}. They optimize resources, analyze metrics, and lead teams to execute strategies that drive revenue and operational efficiency in competitive global markets.`,
        relatedCourses: ["Commerce", "Business Administration", "Finance", "Management", "MBA"], requiredSkills: ["Leadership", "Strategy", "Communication", "Data Analysis"]
    }));

    const designTitles = ["Graphic Designer", "Fashion Designer", "Interior Designer", "Animation Artist", "Architect", "Film Director", "Art Director", "Industrial Designer", "Game Artist", "3D Modeler"];
    const designRoles = designTitles.map(t => ({
        ...base[10], careerName: t, subDomain: "Creative", description: `A highly creative role focusing on ${t}. They blend art and functional design to create products, environments, or media that inspire audiences, solve problems aesthetically, and establish brand identities.`,
        relatedCourses: ["Design", "Architecture", "Fine Arts", "Animation", "Media"], requiredSkills: ["Creativity", "Visual Arts", "Design Tools", "Spatial Awareness"]
    }));

    const remaining = [];
    for(let i=0; i<5; i++) {
        remaining.push({ ...base[3], careerName: `Govt Defense ${i+1}`, domain: "Government", relatedCourses: ["Arts", "Commerce", "Science", "Defense"] });
        remaining.push({ ...base[9], careerName: `Civil Law Specialist ${i+1}`, domain: "Law", relatedCourses: ["Law", "Arts", "Humanities"] });
    }

    return [...base, ...techRoles, ...medRoles, ...bizRoles, ...designRoles, ...remaining];
};

const generateColleges = () => {
    let colleges = [];
    
    // Exact mapping data to generate 15 highly realistic colleges per city
    const targetCities = [
        { state: 'Maharashtra', city: 'Kolhapur', baseName: ['KIT College of Engineering', 'DKTE Society', 'TKIET', 'Shivaji University', 'DY Patil AgTech', 'Sanjay Ghodawat', 'RIT Rajaramnagar', 'Bharati Vidyapeeth', 'Sanjeevan Engg', 'Dr. JJ Magdum', 'Shahaji Law', 'KLE Academy', 'Chhtrapati Shahu', 'Rajarshi Shahu', 'VSI Kolhapur'] },
        { state: 'Maharashtra', city: 'Pune', baseName: ['COEP Tech', 'VIT Pune', 'PICT', 'PCCOE', 'MIT-WPU', 'Symbiosis', 'AFMC', 'Fergusson', 'Modern', 'ILS Law', 'Sinhgad', 'AISSMS', 'Cummins', 'BVP', 'DY Patil Pune'] },
        { state: 'Maharashtra', city: 'Mumbai', baseName: ['VJTI', 'SPIT', 'KJ Somaiya', 'NMIMS', 'Grant Medical', 'St. Xaviers', 'DJ Sanghvi', 'Datta Meghe', 'IIT Bombay', 'Thadomal', 'HR College', 'Mithibai', 'Ruparel', 'KC College', 'Syes'] },
        { state: 'Karnataka', city: 'Bangalore', baseName: ['RVCE', 'BMS College', 'PES University', 'IIM Bangalore', 'St. Josephs', 'New Horizon', 'Ramaiah', 'Christ University', 'Jain Univ', 'NIFT', 'NID Bangalore', 'Mount Carmel', 'Reva', 'Dayananda Sagar', 'KLE'] },
        { state: 'Delhi', city: 'Delhi', baseName: ['IIT Delhi', 'DTU', 'NSUT', 'AIIMS', 'SRCC', 'NIFT Delhi', 'Galgotias', 'Amity', 'IIIT Delhi', 'Hindu College', 'St. Stephens', 'Hansraj', 'LSR', 'Miranda House', 'Jamia Millia'] },
        { state: 'Telangana', city: 'Hyderabad', baseName: ['IIT Hyderabad', 'JNTU', 'CBIT', 'Osmania', 'VNR Vignana', 'IIIT Hyderabad', 'ISB', 'NALSAR', 'Vasavi', 'Gokaraju', 'Muffakham', 'Anurag', 'Vardhaman', 'Nalla Malla', 'CMR'] },
        { state: 'Tamil Nadu', city: 'Chennai', baseName: ['IIT Madras', 'Anna University', 'SRM', 'VIT Chennai', 'Loyola', 'SSN', 'Madras Christian', 'Sathyabama', 'Stella Maris', 'Presidency', 'Madras Med', 'Crescent', 'Hindustan', 'Vel Tech', 'Saveetha'] },
        { state: 'Maharashtra', city: 'Nagpur', baseName: ['VNIT', 'GH Raisoni', 'RCOEM', 'YCCE', 'GMC Nagpur', 'LIT Nagpur', 'Hislop', 'Ankushrao', 'GCOE Nagpur', 'KDK', 'SB Jain', 'Priyadarshini', 'Nagaji', 'TGPCE', 'Dr. Ambedkar College'] }
    ];

    const coursesList = [
        ["Engineering", "Computer Science", "Information Technology", "AI & ML", "Data Science"],
        ["Medical", "Healthcare", "MBBS", "Pharmacy"],
        ["Commerce", "Business Administration", "Finance", "Management", "MBA"],
        ["Design", "Architecture", "Fine Arts", "Animation", "Media"],
        ["Law", "Corporate Law", "Legal Studies"],
        ["Arts", "Humanities", "Science", "Defense"]
    ];

    targetCities.forEach(tc => {
        tc.baseName.forEach((name, idx) => {
            // Distribute courses so every city has a mix of engineering, medical, commerce, arts
            const assignedCourses = coursesList[idx % coursesList.length];
            const isTopTier = idx < 3;
            const cutoff = isTopTier ? (85 + Math.floor(Math.random()*13)) : (50 + Math.floor(Math.random()*30));
            const ratingNumber = isTopTier ? 4.5 + Math.floor(Math.random()*5)/10 : 3.5 + Math.floor(Math.random()*10)/10;
            const placement = isTopTier ? 90 + Math.floor(Math.random()*10) : 60 + Math.floor(Math.random()*25);

            colleges.push({
                collegeName: name,
                state: tc.state,
                city: tc.city,
                coursesOffered: assignedCourses,
                lastCutoff: cutoff,
                fees: `₹${1.5 + Math.random()*2.5} Lakh/year`,
                averagePackage: `₹${4 + Math.random()*8} LPA`,
                highestPackage: `₹${12 + Math.random()*30} LPA`,
                placementRate: `${placement}%`,
                ranking: isTopTier ? `Top 10 in ${tc.state}` : `Top 100 in ${tc.state}`,
                rating: ratingNumber,
                website: `https://www.${name.toLowerCase().replace(/[^a-z]/g, '')}.edu.in`,
                description: `A reputed institution in ${tc.city} known for academic excellence, modern infrastructure, and highly rated faculty members. It provides outstanding opportunities for holistic student development.`,
                facilities: ["Modern Labs", "Extensive Library", "Hostel & Cafeteria", "Sports Complex", "Innovation Cell", "Wi-Fi Campus"]
            });
        });
    });

    return colleges;
};

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/careercraft');
        console.log('Connected to MongoDB for high-quality seeding...');

        await Career.deleteMany({});
        await College.deleteMany({});
        await StateCity.deleteMany({});
        await User.deleteMany({});

        await StateCity.insertMany(statesAndCities);
        console.log(`Seeded State-City mapping.`);

        const finalCareers = expandCareers();
        await Career.insertMany(finalCareers);
        console.log(`Seeded ${finalCareers.length} rich careers across multiple domains.`);

        const finalColleges = generateColleges();
        await College.insertMany(finalColleges);
        console.log(`Seeded ${finalColleges.length} rich realistic colleges spanning 8 core cities.`);

        const users = [
            { name: 'Student User', username: 'student', email: 'student@example.com', password: 'Password123', role: 'student' }
        ];
        await User.create(users);
        console.log(`Seeded default student account.`);

        console.log('Database Seeding Completed Successfully! Ready for Recommendation matching.');
        process.exit();
    } catch (err) {
        console.error('Seeding Error:', err);
        process.exit(1);
    }
};

seedDB();
