import re
import os

original_seed = r"""const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Career = require('./models/Career');
const College = require('./models/College');

const careers = [
    // --- TECHNOLOGY ---
    {
        careerName: 'Software Engineer',
        interestCategory: 'Technology',
        educationRequired: ['Any'],
        minimumMarks: 50,
        description: 'Design, develop, and maintain software systems and applications.',
        requiredSkills: ['Programming (Java/Python/JS)', 'Problem Solving', 'Data Structures', 'Logical Thinking'],
        advantages: ['Very high salary potential', 'Global opportunities', 'Work from home flexibility'],
        disadvantages: ['Rapid skill obsolescence', 'Extremely high competition', 'Screen fatigue'],
        salary: '6-40 LPA',
        averageSalary: '8-15 LPA',
        futureScope: 'Extremely high — cloud and distributed computing continue to expand vastly.',
        growthTrend: 'Very High'
    },
    {
        careerName: 'Data Scientist',
        interestCategory: 'Technology',
        educationRequired: ['Any'],
        minimumMarks: 60,
        description: 'Analyze complex data to help organizations make better decisions using ML and statistical models.',
        requiredSkills: ['Statistics', 'Python/R', 'Machine Learning', 'Data Visualization'],
        advantages: ['High pay', 'Impactful decisions', 'Cross-industry demand'],
        disadvantages: ['Requires strong math background', 'Data cleaning is tedious'],
        salary: '8-35 LPA',
        averageSalary: '10-20 LPA',
        futureScope: 'One of the fastest-growing fields globally; AI integration increasing its intrinsic value.',
        growthTrend: 'Very High'
    },
    {
        careerName: 'AI Engineer',
        interestCategory: 'Technology',
        educationRequired: ['Any'],
        minimumMarks: 65,
        description: 'Build and deploy machine learning models and AI systems for real-world applications.',
        requiredSkills: ['Deep Learning', 'Neural Networks', 'Python', 'Cloud Computing'],
        advantages: ['Cutting-edge technology', 'Extremely high salaries', 'Massive global demand'],
        disadvantages: ['Complex math needed', 'Research heavy'],
        salary: '12-50 LPA',
        averageSalary: '15-25 LPA',
        futureScope: 'AI revolution is driving enormous demand for specialized ML expertise.',
        growthTrend: 'Very High'
    },
    {
        careerName: 'Cybersecurity Analyst',
        interestCategory: 'Technology',
        educationRequired: ['Any'],
        minimumMarks: 55,
        description: 'Protect computer systems and networks from digital attacks and security breaches.',
        requiredSkills: ['Network Security', 'Cryptography', 'Ethical Hacking', 'Risk Analysis'],
        advantages: ['High demand', 'Critical role', 'Great job security'],
        disadvantages: ['High stress', 'Always on-call for emergencies', 'Constant upskilling needed'],
        salary: '6-30 LPA',
        averageSalary: '10-18 LPA',
        futureScope: 'Exponential growth as cyber threats and ransomwares increase globally.',
        growthTrend: 'Very High'
    },
    {
        careerName: 'Web Developer',
        interestCategory: 'Technology',
        educationRequired: ['Any'],
        minimumMarks: 45,
        description: 'Build fast, interactive websites and web applications across full stack technologies.',
        requiredSkills: ['HTML/CSS', 'JavaScript/TypeScript', 'React/Angular', 'Node.js'],
        advantages: ['Easy entry', 'Freelance friendly', 'Creative'],
        disadvantages: ['Framework fatigue', 'Lower starting salaries sometimes'],
        salary: '4-20 LPA',
        averageSalary: '6-12 LPA',
        futureScope: 'Every business needs a web presence, ensuring constant steady growth.',
        growthTrend: 'High'
    },
    {
        careerName: 'Cloud Architect',
        interestCategory: 'Technology',
        educationRequired: ['Any'],
        minimumMarks: 60,
        description: 'Design and manage cloud infrastructure using AWS, Azure, or GCP.',
        requiredSkills: ['AWS/Azure/GCP', 'Linux', 'DevOps', 'Networking'],
        advantages: ['Corporate level impact', 'Very stable', 'High salaries'],
        disadvantages: ['Requires extensive technical certifications', 'High pressure during outages'],
        salary: '12-40 LPA',
        averageSalary: '15-28 LPA',
        futureScope: 'All data is moving to the cloud, making this role vital for the next decade.',
        growthTrend: 'Very High'
    },

    // --- MEDICAL ---
    {
        careerName: 'MBBS',
        interestCategory: 'Medical',
        educationRequired: ['12th Science'],
        minimumMarks: 80,
        description: 'Diagnose and treat illnesses, provide medical care, and promote health.',
        requiredSkills: ['Biology', 'Empathy', 'High Stamina', 'Diagnostic reasoning'],
        advantages: ['High social respect', 'Extreme job security', 'Rewarding work'],
        disadvantages: ['Long study duration (5.5+ years)', 'High stress', 'Irregular hours / Night shifts'],
        salary: '10-50 LPA',
        averageSalary: '12-25 LPA',
        futureScope: 'Healthcare demand rises with population growth and aging demographics.',
        growthTrend: 'High'
    },
    {
        careerName: 'BDS',
        interestCategory: 'Medical',
        educationRequired: ['12th Science'],
        minimumMarks: 70,
        description: 'Specialize in dentistry, oral care, and dental surgery.',
        requiredSkills: ['Dexterity', 'Biology', 'Patience', 'Communication'],
        advantages: ['Fixed working hours', 'High clinic profitability', 'Respected'],
        disadvantages: ['High setup cost for clinics', 'Saturated in some tier-1 urban areas'],
        salary: '4-30 LPA',
        averageSalary: '6-15 LPA',
        futureScope: 'Aesthetic dentistry and cosmetic surgeries are seeing massive growth globally.',
        growthTrend: 'Moderate'
    },
    {
        careerName: 'Pharmacy',
        interestCategory: 'Medical',
        educationRequired: ['12th Science'],
        minimumMarks: 60,
        description: 'Prepare and dispense medications, advise patients, and ensure safe use of pharmaceuticals.',
        requiredSkills: ['Chemistry', 'Attention to detail', 'Regulatory knowledge'],
        advantages: ['Stable career', 'Multiple sectors (Clinical, R&D, Corporate)'],
        disadvantages: ['Repetitive tasks in retail pharmacy', 'Strict regulations'],
        salary: '3-15 LPA',
        averageSalary: '5-10 LPA',
        futureScope: 'Growth driven by pharma industry R&D expansion.',
        growthTrend: 'Moderate'
    },
    {
        careerName: 'Nursing',
        interestCategory: 'Medical',
        educationRequired: ['12th Science'],
        minimumMarks: 50,
        description: 'Provide critical care, assist doctors, and manage patient recovery processes.',
        requiredSkills: ['Compassion', 'Physical Endurance', 'Quick thinking'],
        advantages: ['Extremely high global demand', 'Easy immigration pathways', 'Noble profession'],
        disadvantages: ['Physically exhausting', 'Shift work'],
        salary: '3-12 LPA',
        averageSalary: '4-8 LPA',
        futureScope: 'Massive shortage worldwide ensures permanent high demand and rising wages.',
        growthTrend: 'Very High'
    },
    {
        careerName: 'Physiotherapist',
        interestCategory: 'Medical',
        educationRequired: ['12th Science'],
        minimumMarks: 55,
        description: 'Help patients recover physical movement and manage pain post-injury or surgery.',
        requiredSkills: ['Anatomy knowledge', 'Physical strength', 'Interpersonal skills'],
        advantages: ['Low stress', 'Independent practice easily possible', 'Growing awareness'],
        disadvantages: ['Slower initial salary growth'],
        salary: '3-12 LPA',
        averageSalary: '5-8 LPA',
        futureScope: 'Sedentary lifestyles and sports awareness driving steady growth.',
        growthTrend: 'High'
    },

    // --- COMMERCE & FINANCE ---
    {
        careerName: 'CA',
        interestCategory: 'Finance',
        educationRequired: ['Any'],
        minimumMarks: 60,
        description: 'Manage financial records, audit accounts, handle taxation, and provide financial advice to businesses.',
        requiredSkills: ['Accounting', 'Taxation Law', 'Auditing', 'Numerical Analysis'],
        advantages: ['Very high earning potential', 'Professional recognition', 'Job security'],
        disadvantages: ['1st attempt passing is severely low', 'Tremendous workload during audit season'],
        salary: '8-50 LPA',
        averageSalary: '10-20 LPA',
        futureScope: 'GST, complex corporate compliance required everywhere.',
        growthTrend: 'High'
    },
    {
        careerName: 'CS',
        interestCategory: 'Finance',
        educationRequired: ['Any'],
        minimumMarks: 55,
        description: 'Company Secretary dealing with legal compliance, corporate governance, and board management.',
        requiredSkills: ['Corporate Law', 'Compliance', 'Drafting', 'Administrative skills'],
        advantages: ['Statutory requirement for big firms', 'Corporate board level access'],
        disadvantages: ['Niche field', 'Heavy compliance reading'],
        salary: '6-25 LPA',
        averageSalary: '8-15 LPA',
        futureScope: 'Corporate governance getting stricter ensures steady demand.',
        growthTrend: 'Moderate'
    },
    {
        careerName: 'BBA',
        interestCategory: 'Business',
        educationRequired: ['Any'],
        minimumMarks: 50,
        description: 'General management undergraduate degree focusing on leadership and basic corporate operations.',
        requiredSkills: ['Communication', 'Presentation', 'Basic Management', 'Teamwork'],
        advantages: ['Versatile', 'Great stepping stone to MBA'],
        disadvantages: ['Usually requires an MBA for top roles'],
        salary: '3-8 LPA',
        averageSalary: '4-6 LPA',
        futureScope: 'Stable entry path into corporate pipelines.',
        growthTrend: 'Moderate'
    },
    {
        careerName: 'MBA',
        interestCategory: 'Business',
        educationRequired: ['Any'],
        minimumMarks: 55,
        description: 'Master of Business Administration for senior corporate leadership, strategy, and operations.',
        requiredSkills: ['Leadership', 'Strategic Thinking', 'Networking', 'Financial Modeling'],
        advantages: ['Huge salary bumps', 'Network building', 'Fast track to leadership'],
        disadvantages: ['High degree cost', 'Value highly dependent on college tier (IIMs vs Tier 3)'],
        salary: '10-60 LPA',
        averageSalary: '12-25 LPA',
        futureScope: 'Top tier MBAs always in high demand globally for executive roles.',
        growthTrend: 'High'
    },
    {
        careerName: 'Banking',
        interestCategory: 'Finance',
        educationRequired: ['Any'],
        minimumMarks: 50,
        description: 'Commercial and retail banking operations, loan processing, and wealth management.',
        requiredSkills: ['Customer Service', 'Financial Products', 'Sales', 'Risk Assessment'],
        advantages: ['Stable', 'Good perks in PSU', 'Clear hierarchy'],
        disadvantages: ['Sales pressure in private sector'],
        salary: '4-20 LPA',
        averageSalary: '6-12 LPA',
        futureScope: 'Digital relationship management is taking over branch operations.',
        growthTrend: 'Moderate'
    },

    // --- ARTS & DESIGN ---
    {
        careerName: 'Journalism',
        interestCategory: 'Arts & Design',
        educationRequired: ['Any'],
        minimumMarks: 45,
        description: 'Reporting news, writing articles, and covering events for print, broadcast, or digital media.',
        requiredSkills: ['Writing', 'Research', 'Public Speaking', 'Curiosity'],
        advantages: ['Exciting', 'Public influence', 'Networking opportunities'],
        disadvantages: ['High pressure deadlines', 'Inconsistent hours'],
        salary: '3-15 LPA',
        averageSalary: '4-8 LPA',
        futureScope: 'Transitioning heavily to digital OTT and independent media platforms.',
        growthTrend: 'Moderate'
    },
    {
        careerName: 'Psychology',
        interestCategory: 'Arts & Design',
        educationRequired: ['Any'],
        minimumMarks: 55,
        description: 'Study human behavior, mental health, and provide counseling or corporate organizational consulting.',
        requiredSkills: ['Empathy', 'Active Listening', 'Analytical thinking', 'Patience'],
        advantages: ['Fulfilling work', 'Independent practice', 'Growing social acceptance'],
        disadvantages: ['Emotionally taxing', 'Takes time to build client base'],
        salary: '4-20 LPA',
        averageSalary: '6-10 LPA',
        futureScope: 'Mental health awareness is driving explosive growth in therapy/consulting demand.',
        growthTrend: 'Very High'
    },
    {
        careerName: 'Animation',
        interestCategory: 'Arts & Design',
        educationRequired: ['Any'],
        minimumMarks: 40,
        description: 'Create 2D/3D moving images for movies, games, and digital content.',
        requiredSkills: ['Maya/Blender', 'Creativity', 'Patience', 'Storyboarding'],
        advantages: ['Fun and creative', 'Global project access'],
        disadvantages: ['Long rendering hours', 'High hardware cost'],
        salary: '4-25 LPA',
        averageSalary: '6-12 LPA',
        futureScope: 'Gaming and OTT platforms driving huge demand for VFX/Animators.',
        growthTrend: 'High'
    },
    {
        careerName: 'Graphic Design',
        interestCategory: 'Arts & Design',
        educationRequired: ['Any'],
        minimumMarks: 40,
        description: 'Visual communication combining images, words, and ideas to convey information.',
        requiredSkills: ['Adobe CC', 'Typography', 'Color Theory', 'Creativity'],
        advantages: ['Remote friendly', 'Freelance potential', 'High tech demand'],
        disadvantages: ['Subjective feedback loops from clients'],
        salary: '3-15 LPA',
        averageSalary: '5-9 LPA',
        futureScope: 'Constant need for UI/UX and branding in a digital-first economy.',
        growthTrend: 'High'
    },

    // --- GOVERNMENT / LAW / DEFENSE ---
    {
        careerName: 'UPSC',
        interestCategory: 'Government Jobs',
        educationRequired: ['Any'],
        minimumMarks: 50,
        description: 'Top administrative officers (IAS, IPS, IFS) responsible for Indian governance and policy.',
        requiredSkills: ['Vast General Knowledge', 'Leadership', 'Decision Making', 'Patience'],
        advantages: ['Highest prestige in India', 'Excellent perks & power', 'Job security for life'],
        disadvantages: ['Exam is extremely tough', '2-3 years prep common'],
        salary: '8-15 LPA',
        averageSalary: '9-12 LPA',
        futureScope: 'Always relevant; critical backbone of Indian governance.',
        growthTrend: 'Stable'
    },
    {
        careerName: 'MPSC',
        interestCategory: 'Government Jobs',
        educationRequired: ['Any'],
        minimumMarks: 45,
        description: 'State level civil services administrative officers across major Indian states.',
        requiredSkills: ['State Knowledge', 'Administration', 'Law'],
        advantages: ['State level power', 'Great job security', 'Ability to stay in home state'],
        disadvantages: ['Intense exam competition'],
        salary: '6-12 LPA',
        averageSalary: '7-10 LPA',
        futureScope: 'Stable requirement for state block governance.',
        growthTrend: 'Stable'
    },
    {
        careerName: 'SSC',
        interestCategory: 'Government Jobs',
        educationRequired: ['Any'],
        minimumMarks: 45,
        description: 'Staff Selection Commission roles forming the backbone of central government ministries.',
        requiredSkills: ['Quantitative Aptitude', 'Reasoning', 'English'],
        advantages: ['Central government stability', 'Light workload compared to private sector'],
        disadvantages: ['Bureaucratic environment', 'Slow promotions sometimes'],
        salary: '5-11 LPA',
        averageSalary: '6-9 LPA',
        futureScope: 'Consistent steady hiring every year.',
        growthTrend: 'Stable'
    },
    {
        careerName: 'Defense',
        interestCategory: 'Defense',
        educationRequired: ['Any'],
        minimumMarks: 50,
        description: 'Serve the nation as a commissioned officer via NDA/CDS across Army, Navy, or Air Force.',
        requiredSkills: ['Extreme Physical Fitness', 'Mental Toughness', 'Discipline', 'Leadership'],
        advantages: ['National pride', 'Job security', 'Exceptional lifestyle perks'],
        disadvantages: ['Danger to life', 'Away from family for long tracts'],
        salary: '8-20 LPA',
        averageSalary: '10-14 LPA',
        futureScope: 'Modernizing defense forces requires new tech-savvy officer recruits.',
        growthTrend: 'Stable'
    },
    {
        careerName: 'Law',
        interestCategory: 'Law',
        educationRequired: ['Any'],
        minimumMarks: 55,
        description: 'Represent clients, draft legal documents, and provide counsel in courts or corporate firms.',
        requiredSkills: ['Argumentation', 'Research', 'Contract Drafting', 'Public Speaking'],
        advantages: ['Intellectual work', 'Respected profession', 'High earnings at partner level'],
        disadvantages: ['Long education', 'Slow early-career growth in litigation'],
        salary: '4-50 LPA',
        averageSalary: '8-20 LPA',
        futureScope: 'Corporate law, IPR, and cyber law growing rapidly.',
        growthTrend: 'High'
    },
    
    // --- NEW DEFENSE ROLES ---
    {
        careerName: 'NDA Officer',
        interestCategory: 'Defense',
        educationRequired: ['12th Science', '12th'],
        minimumMarks: 50,
        description: 'Join Indian Armed Forces through NDA exam.',
        requiredSkills: ['Physical Fitness', 'Leadership', 'Discipline', 'Mental Strength'],
        advantages: ['Respect in society', 'Government benefits', 'Job security'],
        disadvantages: ['High physical standards', 'Strict lifestyle'],
        salary: '6-12 LPA',
        averageSalary: '8-12 LPA',
        futureScope: 'Promotion to higher ranks',
        growthTrend: 'Stable'
    },
    {
        careerName: 'CDS Officer',
        interestCategory: 'Defense',
        educationRequired: ['Any'],
        minimumMarks: 50,
        description: 'Join Indian Armed Forces as a commissioned officer after graduation.',
        requiredSkills: ['Physical Fitness', 'Leadership', 'Discipline', 'Tactical Planning'],
        advantages: ['Respect in society', 'Government benefits', 'Job security'],
        disadvantages: ['High physical standards', 'Strict lifestyle'],
        salary: '8-15 LPA',
        averageSalary: '10-15 LPA',
        futureScope: 'Promotion to higher ranks like Major, Colonel.',
        growthTrend: 'Stable'
    },
    {
        careerName: 'Indian Army Officer',
        interestCategory: 'Defense',
        educationRequired: ['Any', '12th Science'],
        minimumMarks: 50,
        description: 'Serve the nation as an officer in the Indian Army.',
        requiredSkills: ['Physical Fitness', 'Mental Toughness', 'Discipline', 'Leadership'],
        advantages: ['National pride', 'Job security', 'Exceptional lifestyle perks'],
        disadvantages: ['Danger to life', 'Away from family for long tracts'],
        salary: '8-20 LPA',
        averageSalary: '10-14 LPA',
        futureScope: 'Commanding battalions and higher formations.',
        growthTrend: 'Stable'
    },
    {
        careerName: 'Indian Navy Officer',
        interestCategory: 'Defense',
        educationRequired: ['12th Science'],
        minimumMarks: 60,
        description: 'Serve the nation as an officer in the Indian Navy.',
        requiredSkills: ['Physical Fitness', 'Technical adaptibility', 'Discipline', 'Leadership'],
        advantages: ['Travel the world', 'High tech environment', 'Prestigious'],
        disadvantages: ['Months at sea', 'Isolation from family'],
        salary: '8-20 LPA',
        averageSalary: '10-15 LPA',
        futureScope: 'Commanding ships and submarines.',
        growthTrend: 'Stable'
    },
    {
        careerName: 'Indian Air Force Officer',
        interestCategory: 'Defense',
        educationRequired: ['12th Science'],
        minimumMarks: 60,
        description: 'Serve the nation as an officer in the Indian Air Force (Flying / Ground Duty).',
        requiredSkills: ['Aptitude for flying', 'Quick reflexes', 'Discipline', 'Leadership'],
        advantages: ['Thrilling profession', 'Flying advanced jets', 'Highly structured'],
        disadvantages: ['High risk', 'Extreme physical and medical requirements'],
        salary: '10-25 LPA',
        averageSalary: '12-18 LPA',
        futureScope: 'Rising to Wing Commander and higher ranks.',
        growthTrend: 'Stable'
    },
    {
        careerName: 'Technical Entry Army',
        interestCategory: 'Defense',
        educationRequired: ['12th Science', 'Any'],
        minimumMarks: 60,
        description: 'Join the Indian Army through Technical Entry Scheme or TGC.',
        requiredSkills: ['Engineering Knowledge', 'Physical Fitness', 'Problem Solving'],
        advantages: ['Technical work combined with defense perks'],
        disadvantages: ['Strict physical standards'],
        salary: '10-18 LPA',
        averageSalary: '12-18 LPA',
        futureScope: 'High tech adoption in military ensures growth.',
        growthTrend: 'High'
    },
    {
        careerName: 'Air Force Technical Branch',
        interestCategory: 'Defense',
        educationRequired: ['12th Science', 'Any'],
        minimumMarks: 60,
        description: 'Maintain and operate sophisticated aeronautical equipment in the IAF.',
        requiredSkills: ['Engineering Knowledge', 'Aeronautical Interest', 'Discipline'],
        advantages: ['Work with advanced aircrafts'],
        disadvantages: ['Highly demanding technical role'],
        salary: '10-18 LPA',
        averageSalary: '12-18 LPA',
        futureScope: 'Aviation technology is rapidly advancing.',
        growthTrend: 'High'
    },
    {
        careerName: 'Soldier (GD)',
        interestCategory: 'Defense',
        educationRequired: ['10th', '12th', 'Any'],
        minimumMarks: 45,
        description: 'General Duty soldier in the Indian Army.',
        requiredSkills: ['Extreme Physical Fitness', 'Discipline', 'Weapon handling'],
        advantages: ['Early entry into defense', 'Agniveer options'],
        disadvantages: ['Physically rigorous', 'Risk to life'],
        salary: '3-6 LPA',
        averageSalary: '4-5 LPA',
        futureScope: 'Can be promoted to JCO ranks over time.',
        growthTrend: 'Stable'
    },
    {
        careerName: 'Navy Sailor',
        interestCategory: 'Defense',
        educationRequired: ['10th', '12th Science', 'Any'],
        minimumMarks: 50,
        description: 'Serve as a sailor in the Indian Navy.',
        requiredSkills: ['Physical Fitness', 'Technical aptitude', 'Swimming'],
        advantages: ['Travel', 'Technical training'],
        disadvantages: ['Long days at sea'],
        salary: '4-8 LPA',
        averageSalary: '5-7 LPA',
        futureScope: 'Promotion to Master Chief Petty Officer.',
        growthTrend: 'Stable'
    },
    {
        careerName: 'Airman',
        interestCategory: 'Defense',
        educationRequired: ['10th', '12th Science', 'Any'],
        minimumMarks: 50,
        description: 'Serve as an airman in the Indian Air Force.',
        requiredSkills: ['Technical aptitude', 'Discipline', 'Physical Fitness'],
        advantages: ['Technical trades available', 'Good lifestyle'],
        disadvantages: ['Frequent postings'],
        salary: '4-8 LPA',
        averageSalary: '5-7 LPA',
        futureScope: 'Promotion to Master Warrant Officer.',
        growthTrend: 'Stable'
    }
];

const colleges = [
    // MAHARASHTRA - PUNE (Top Tier to Tier 3)
    { collegeName: 'COEP Technological University', state: 'Maharashtra', city: 'Pune', course: ['Software Engineer', 'Data Scientist', 'AI Engineer', 'Mechanical Engineering'], lastCutoff: 98, intake: 120, fees: '1.2 Lakh/year', averagePackage: '8 LPA', highestPackage: '25 LPA', placementRate: '95%', rating: 4.8, website: 'https://coep.org.in', description: 'One of the top engineering colleges in Maharashtra with elite placements.' },
    { collegeName: 'VIT Pune', state: 'Maharashtra', city: 'Pune', course: ['Software Engineer', 'Web Developer', 'Cybersecurity Analyst'], lastCutoff: 95, intake: 180, fees: '1.8 Lakh/year', averagePackage: '6 LPA', highestPackage: '20 LPA', placementRate: '92%', rating: 4.5, website: 'https://vit.edu', description: 'Excellent autonomous college with strong industry ties.' },
    { collegeName: 'PICT Pune', state: 'Maharashtra', city: 'Pune', course: ['Software Engineer', 'Data Scientist', 'AI Engineer'], lastCutoff: 97, intake: 240, fees: '1.5 Lakh/year', averagePackage: '7 LPA', highestPackage: '30 LPA', placementRate: '97%', rating: 4.7, website: 'https://pict.edu', description: 'Best private college in Pune strictly focused on IT and CS.' },
    { collegeName: 'PCCOE Pune', state: 'Maharashtra', city: 'Pune', course: ['Software Engineer', 'Web Developer'], lastCutoff: 93, intake: 180, fees: '1.4 Lakh/year', averagePackage: '5 LPA', highestPackage: '15 LPA', placementRate: '90%', rating: 4.2, website: 'https://pccoepune.com', description: 'Known for extremely strict academics and guaranteed placements.' },
    { collegeName: 'MIT-WPU', state: 'Maharashtra', city: 'Pune', course: ['Software Engineer', 'BBA', 'MBA', 'Graphic Design'], lastCutoff: 84, intake: 600, fees: '3.5 Lakh/year', averagePackage: '5.5 LPA', highestPackage: '18 LPA', placementRate: '85%', rating: 4.1, website: 'https://mitwpu.edu.in', description: 'Premium private university with massive campus culture.' },
    { collegeName: 'Symbiosis SCMS', state: 'Maharashtra', city: 'Pune', course: ['BBA'], lastCutoff: 89, intake: 300, fees: '4.0 Lakh/year', averagePackage: '6 LPA', highestPackage: '12 LPA', placementRate: '88%', rating: 4.6, website: 'https://scmspune.ac.in', description: 'Top ranking BBA college nationally.' },
    { collegeName: 'AFMC Pune', state: 'Maharashtra', city: 'Pune', course: ['MBBS', 'Nursing'], lastCutoff: 97, intake: 150, fees: '0.1 Lakh/year', averagePackage: '12 LPA', highestPackage: '15 LPA', placementRate: '100%', rating: 4.9, website: 'https://afmc.nic.in', description: 'Armed Forces Medical College, unparalleled prestige.' },
    { collegeName: 'Fergusson College', state: 'Maharashtra', city: 'Pune', course: ['Psychology', 'Journalism', 'Animation'], lastCutoff: 91, intake: 60, fees: '0.5 Lakh/year', averagePackage: '4 LPA', highestPackage: '8 LPA', placementRate: '75%', rating: 4.5, website: 'https://fergusson.edu', description: 'Historic arts and science college globally renowned.' },
    { collegeName: 'Sinhgad College of Engineering', state: 'Maharashtra', city: 'Pune', course: ['Software Engineer', 'Cloud Architect'], lastCutoff: 80, intake: 300, fees: '1.2 Lakh/year', averagePackage: '4.5 LPA', highestPackage: '10 LPA', placementRate: '75%', rating: 3.8, website: 'https://sinhgad.edu', description: 'Massive engineering campus catering to major intake numbers.' },
    { collegeName: 'Modern College', state: 'Maharashtra', city: 'Pune', course: ['BBA', 'Graphic Design', 'Psychology'], lastCutoff: 65, intake: 120, fees: '0.4 Lakh/year', averagePackage: '3 LPA', highestPackage: '6 LPA', placementRate: '60%', rating: 3.6, website: 'https://moderncollegepune.edu.in', description: 'Standard commerce and arts college.' },
    { collegeName: 'ILS Law College', state: 'Maharashtra', city: 'Pune', course: ['Law'], lastCutoff: 90, intake: 240, fees: '0.4 Lakh/year', averagePackage: '10 LPA', highestPackage: '25 LPA', placementRate: '85%', rating: 4.7, website: 'https://ilslaw.edu', description: 'One of the best law colleges in India.' },

    // MAHARASHTRA - MUMBAI
    { collegeName: 'VJTI Mumbai', state: 'Maharashtra', city: 'Mumbai', course: ['Software Engineer', 'Cybersecurity Analyst'], lastCutoff: 99, intake: 60, fees: '0.8 Lakh/year', averagePackage: '10 LPA', highestPackage: '44 LPA', placementRate: '98%', rating: 4.8, website: 'https://vjti.ac.in', description: 'Legendary state government engineering college.' },
    { collegeName: 'SPIT', state: 'Maharashtra', city: 'Mumbai', course: ['Software Engineer', 'AI Engineer'], lastCutoff: 98, intake: 120, fees: '1.7 Lakh/year', averagePackage: '12 LPA', highestPackage: '35 LPA', placementRate: '99%', rating: 4.7, website: 'https://spit.ac.in', description: 'Extremely focused tech institute in Mumbai.' },
    { collegeName: 'K.J. Somaiya', state: 'Maharashtra', city: 'Mumbai', course: ['Software Engineer', 'MBA', 'BBA'], lastCutoff: 92, intake: 240, fees: '3.0 Lakh/year', averagePackage: '9 LPA', highestPackage: '20 LPA', placementRate: '90%', rating: 4.3, website: 'https://somaiya.edu', description: 'Massive private campus.' },
    { collegeName: 'NMIMS', state: 'Maharashtra', city: 'Mumbai', course: ['BBA', 'MBA', 'CA', 'Banking', 'Software Engineer'], lastCutoff: 94, intake: 600, fees: '5.0 Lakh/year', averagePackage: '14 LPA', highestPackage: '30 LPA', placementRate: '95%', rating: 4.7, website: 'https://nmims.edu', description: 'Elite private university globally recognized.' },
    { collegeName: 'Grant Medical College', state: 'Maharashtra', city: 'Mumbai', course: ['MBBS', 'Physiotherapist', 'Nursing'], lastCutoff: 97, intake: 250, fees: '1.2 Lakh/year', averagePackage: '12 LPA', highestPackage: '18 LPA', placementRate: '100%', rating: 4.8, website: 'https://gmcjjh.org', description: 'JJ Hospital affiliated top medical tier.' },
    { collegeName: 'St. Xaviers College', state: 'Maharashtra', city: 'Mumbai', course: ['Journalism', 'Psychology'], lastCutoff: 95, intake: 60, fees: '0.6 Lakh/year', averagePackage: '6 LPA', highestPackage: '12 LPA', placementRate: '80%', rating: 4.8, website: 'https://xaviers.edu', description: 'Historic, beautiful, elites list college.' },
    { collegeName: 'DJ Sanghvi', state: 'Maharashtra', city: 'Mumbai', course: ['Software Engineer', 'Data Scientist'], lastCutoff: 96, intake: 180, fees: '1.9 Lakh/year', averagePackage: '8 LPA', highestPackage: '20 LPA', placementRate: '94%', rating: 4.5, website: 'https://djsce.ac.in', description: 'Top tier Gujarati minority tech college.' },
    { collegeName: 'Datta Meghe Engineering', state: 'Maharashtra', city: 'Mumbai', course: ['Software Engineer', 'Web Developer'], lastCutoff: 72, intake: 120, fees: '1.3 Lakh/year', averagePackage: '4.5 LPA', highestPackage: '10 LPA', placementRate: '70%', rating: 3.7, website: 'https://dmce.ac.in', description: 'Average suburban tech college.' },

    // MAHARASHTRA - NAGPUR & NASHIK & AURANGABAD
    { collegeName: 'VNIT Nagpur', state: 'Maharashtra', city: 'Nagpur', course: ['Software Engineer', 'AI Engineer'], lastCutoff: 97, intake: 90, fees: '1.5 Lakh/year', averagePackage: '11 LPA', highestPackage: '30 LPA', placementRate: '96%', rating: 4.7, website: 'https://vnit.ac.in', description: 'Elite NIT.' },
    { collegeName: 'G.H. Raisoni', state: 'Maharashtra', city: 'Nagpur', course: ['Software Engineer', 'BBA'], lastCutoff: 75, intake: 240, fees: '1.2 Lakh/year', averagePackage: '4 LPA', highestPackage: '9 LPA', placementRate: '75%', rating: 3.9, website: 'https://raisoni.net', description: 'Well known private campus in Vidarbha.' },
    { collegeName: 'KK Wagh', state: 'Maharashtra', city: 'Nashik', course: ['Software Engineer', 'Mechanical Engineering'], lastCutoff: 82, intake: 120, fees: '1.1 Lakh/year', averagePackage: '4.5 LPA', highestPackage: '11 LPA', placementRate: '78%', rating: 4.0, website: 'https://kkwagh.edu.in', description: 'Best technical institute in Nashik.' },
    { collegeName: 'JNEC Aurangabad', state: 'Maharashtra', city: 'Aurangabad', course: ['Software Engineer', 'Architecture'], lastCutoff: 78, intake: 120, fees: '1.3 Lakh/year', averagePackage: '4 LPA', highestPackage: '8 LPA', placementRate: '70%', rating: 3.8, website: 'https://jnec.org', description: 'Prominent tier-2 city college.' },

    // DELHI & NCR
    { collegeName: 'IIT Delhi', state: 'Delhi', city: 'New Delhi', course: ['Software Engineer', 'Data Scientist', 'AI Engineer'], lastCutoff: 99.8, intake: 100, fees: '2.5 Lakh/year', averagePackage: '20 LPA', highestPackage: '1 CPA', placementRate: '100%', rating: 5.0, website: 'https://home.iitd.ac.in', description: 'Absolute peak Indian tech engineering.' },
    { collegeName: 'DTU', state: 'Delhi', city: 'New Delhi', course: ['Software Engineer', 'Cybersecurity Analyst'], lastCutoff: 96, intake: 150, fees: '2.0 Lakh/year', averagePackage: '15 LPA', highestPackage: '60 LPA', placementRate: '95%', rating: 4.6, website: 'https://dtu.ac.in', description: 'Delhi Technological University.' },
    { collegeName: 'NSUT', state: 'Delhi', city: 'New Delhi', course: ['Software Engineer', 'AI Engineer'], lastCutoff: 95, intake: 120, fees: '2.2 Lakh/year', averagePackage: '14 LPA', highestPackage: '50 LPA', placementRate: '92%', rating: 4.5, website: 'https://nsut.ac.in', description: 'Highly competitive state university.' },
    { collegeName: 'AIIMS Delhi', state: 'Delhi', city: 'New Delhi', course: ['MBBS', 'Nursing'], lastCutoff: 99.9, intake: 50, fees: '0.1 Lakh/year', averagePackage: '15 LPA', highestPackage: '25 LPA', placementRate: '100%', rating: 5.0, website: 'https://aiims.edu', description: 'The absolute best medical college in India.' },
    { collegeName: 'SRCC', state: 'Delhi', city: 'New Delhi', course: ['BBA', 'CA', 'Banking', 'MBA'], lastCutoff: 99.5, intake: 200, fees: '0.4 Lakh/year', averagePackage: '14 LPA', highestPackage: '30 LPA', placementRate: '98%', rating: 4.9, website: 'https://srcc.edu', description: 'Unbeatable commerce college.' },
    { collegeName: 'NIFT Delhi', state: 'Delhi', city: 'New Delhi', course: ['Graphic Design', 'Animation'], lastCutoff: 90, intake: 80, fees: '3.0 Lakh/year', averagePackage: '8 LPA', highestPackage: '20 LPA', placementRate: '90%', rating: 4.6, website: 'https://nift.ac.in', description: 'Top fashion and design.' },
    { collegeName: 'Galgotias University', state: 'Delhi', city: 'New Delhi', course: ['Software Engineer', 'BBA', 'Journalism', 'Law'], lastCutoff: 60, intake: 1000, fees: '1.8 Lakh/year', averagePackage: '4 LPA', highestPackage: '12 LPA', placementRate: '75%', rating: 3.8, website: 'https://galgotiasuniversity.edu.in', description: 'Massive private university accommodating lower scores.' },
    { collegeName: 'Amity Noida', state: 'Delhi', city: 'New Delhi', course: ['Software Engineer', 'MBA', 'Psychology', 'Law'], lastCutoff: 65, intake: 2000, fees: '4.0 Lakh/year', averagePackage: '5 LPA', highestPackage: '18 LPA', placementRate: '80%', rating: 4.0, website: 'https://amity.edu', description: 'Lavish private university offering huge course breadth.' },

    // KARNATAKA
    { collegeName: 'RV College of Engineering', state: 'Karnataka', city: 'Bangalore', course: ['Software Engineer', 'Cybersecurity Analyst', 'Cloud Architect'], lastCutoff: 97, intake: 180, fees: '2.5 Lakh/year', averagePackage: '10 LPA', highestPackage: '35 LPA', placementRate: '96%', rating: 4.7, website: 'https://rvce.edu.in', description: 'Top COMEDK engineering college.' },
    { collegeName: 'BMS College', state: 'Karnataka', city: 'Bangalore', course: ['Software Engineer', 'Data Scientist'], lastCutoff: 94, intake: 120, fees: '2.5 Lakh/year', averagePackage: '8 LPA', highestPackage: '25 LPA', placementRate: '92%', rating: 4.5, website: 'https://bmsce.ac.in', description: 'Historic private campus.' },
    { collegeName: 'PES University', state: 'Karnataka', city: 'Bangalore', course: ['Software Engineer', 'AI Engineer', 'MBA'], lastCutoff: 95, intake: 600, fees: '4.5 Lakh/year', averagePackage: '9 LPA', highestPackage: '40 LPA', placementRate: '93%', rating: 4.5, website: 'https://pes.edu', description: 'Fast growing rigorous university.' },
    { collegeName: 'IIM Bangalore', state: 'Karnataka', city: 'Bangalore', course: ['MBA', 'Banking'], lastCutoff: 99.5, intake: 450, fees: '24.0 Lakh/year', averagePackage: '30 LPA', highestPackage: '60 LPA', placementRate: '100%', rating: 5.0, website: 'https://iimb.ac.in', description: 'Globally prestigious MBA program.' },
    { collegeName: 'St. Joseph\'s Institute', state: 'Karnataka', city: 'Bangalore', course: ['BBA', 'Commerce', 'Psychology'], lastCutoff: 88, intake: 150, fees: '1.2 Lakh/year', averagePackage: '6 LPA', highestPackage: '10 LPA', placementRate: '80%', rating: 4.3, website: 'https://sjc.ac.in', description: 'Tier-1 arts and commerce college.' },
    { collegeName: 'New Horizon College', state: 'Karnataka', city: 'Bangalore', course: ['Software Engineer', 'BBA'], lastCutoff: 68, intake: 300, fees: '2.5 Lakh/year', averagePackage: '4.5 LPA', highestPackage: '12 LPA', placementRate: '80%', rating: 3.9, website: 'https://newhorizonindia.edu', description: 'Private college located near tech parks.' },
    { collegeName: 'JSS University', state: 'Karnataka', city: 'Mysore', course: ['MBBS', 'Pharmacy', 'BDS'], lastCutoff: 85, intake: 200, fees: '15.0 Lakh/year', averagePackage: '8 LPA', highestPackage: '15 LPA', placementRate: '90%', rating: 4.2, website: 'https://jssuni.edu.in', description: 'Deemed medical university.' },
    { collegeName: 'SJCE Mysore', state: 'Karnataka', city: 'Mysore', course: ['Software Engineer', 'Mechanical Engineering'], lastCutoff: 88, intake: 120, fees: '1.4 Lakh/year', averagePackage: '6 LPA', highestPackage: '16 LPA', placementRate: '85%', rating: 4.1, website: 'https://sjce.ac.in', description: 'Autonomous premier college in Mysore.' },

    // TELANGANA (Hyderabad)
    { collegeName: 'IIT Hyderabad', state: 'Telangana', city: 'Hyderabad', course: ['Software Engineer', 'AI Engineer'], lastCutoff: 98.5, intake: 60, fees: '2.2 Lakh/year', averagePackage: '16 LPA', highestPackage: '50 LPA', placementRate: '98%', rating: 4.8, website: 'https://iith.ac.in', description: 'Rapidly rising IIT.' },
    { collegeName: 'JNTU Hyderabad', state: 'Telangana', city: 'Hyderabad', course: ['Software Engineer', 'Cloud Architect'], lastCutoff: 94, intake: 180, fees: '0.8 Lakh/year', averagePackage: '7 LPA', highestPackage: '20 LPA', placementRate: '90%', rating: 4.4, website: 'https://jntuh.ac.in', description: 'Public state university.' },
    { collegeName: 'CBIT', state: 'Telangana', city: 'Hyderabad', course: ['Software Engineer', 'Data Scientist'], lastCutoff: 92, intake: 120, fees: '1.4 Lakh/year', averagePackage: '7.5 LPA', highestPackage: '22 LPA', placementRate: '88%', rating: 4.3, website: 'https://cbit.ac.in', description: 'Chaitanya Bharathi Institute of Technology.' },
    { collegeName: 'Osmania University', state: 'Telangana', city: 'Hyderabad', course: ['BBA', 'Psychology', 'Law'], lastCutoff: 85, intake: 400, fees: '0.5 Lakh/year', averagePackage: '4.5 LPA', highestPackage: '10 LPA', placementRate: '75%', rating: 4.1, website: 'https://osmania.ac.in', description: 'Historic state university.' },
    { collegeName: 'VNR Vignana Jyothi', state: 'Telangana', city: 'Hyderabad', course: ['Software Engineer', 'Web Developer'], lastCutoff: 88, intake: 240, fees: '1.5 Lakh/year', averagePackage: '6 LPA', highestPackage: '15 LPA', placementRate: '85%', rating: 4.0, website: 'https://vnrvjiet.ac.in', description: 'High tier private institute.' },

    // TAMIL NADU (Chennai)
    { collegeName: 'IIT Madras', state: 'Tamil Nadu', city: 'Chennai', course: ['Software Engineer', 'AI Engineer', 'Data Scientist'], lastCutoff: 99.8, intake: 80, fees: '2.5 Lakh/year', averagePackage: '18 LPA', highestPackage: '60 LPA', placementRate: '100%', rating: 5.0, website: 'https://iitm.ac.in', description: 'Ranked #1 Engineering Institute in India constantly.' },
    { collegeName: 'Anna University (CEG)', state: 'Tamil Nadu', city: 'Chennai', course: ['Software Engineer', 'Web Developer'], lastCutoff: 97, intake: 150, fees: '0.6 Lakh/year', averagePackage: '8 LPA', highestPackage: '20 LPA', placementRate: '95%', rating: 4.6, website: 'https://annauniv.edu', description: 'College of Engineering Guindy.' },
    { collegeName: 'SRM Institute of Science', state: 'Tamil Nadu', city: 'Chennai', course: ['Software Engineer', 'MBA', 'Animation', 'MBBS'], lastCutoff: 70, intake: 2000, fees: '3.5 Lakh/year', averagePackage: '5 LPA', highestPackage: '25 LPA', placementRate: '85%', rating: 4.2, website: 'https://srmist.edu.in', description: 'Massive private deemed university.' },
    { collegeName: 'VIT Chennai', state: 'Tamil Nadu', city: 'Chennai', course: ['Software Engineer', 'Web Developer', 'MBA'], lastCutoff: 85, intake: 800, fees: '2.0 Lakh/year', averagePackage: '6 LPA', highestPackage: '20 LPA', placementRate: '90%', rating: 4.3, website: 'https://vit.ac.in', description: 'Vellore Institute technology Chennai Campus.' },
    { collegeName: 'Loyola College', state: 'Tamil Nadu', city: 'Chennai', course: ['BBA', 'Journalism', 'Psychology'], lastCutoff: 94, intake: 100, fees: '0.8 Lakh/year', averagePackage: '6 LPA', highestPackage: '12 LPA', placementRate: '85%', rating: 4.7, website: 'https://loyolacollege.edu', description: 'One of the best Arts colleges in South India.' },

    // DEFENSE ACADEMIES
    { collegeName: 'NDA Khadakwasla', state: 'Maharashtra', city: 'Pune', course: ['NDA Officer', 'Indian Army Officer', 'Indian Navy Officer', 'Indian Air Force Officer'], lastCutoff: 60, intake: 400, fees: '0 Lakh/year', averagePackage: '12 LPA', highestPackage: '18 LPA', placementRate: '100%', rating: 5.0, website: 'https://nda.nic.in', description: 'Premier joint services training institution.' },
    { collegeName: 'IMA Dehradun', state: 'Uttarakhand', city: 'Dehradun', course: ['CDS Officer', 'Indian Army Officer', 'Technical Entry Army'], lastCutoff: 60, intake: 250, fees: '0 Lakh/year', averagePackage: '12 LPA', highestPackage: '18 LPA', placementRate: '100%', rating: 5.0, website: 'https://indianarmy.nic.in', description: 'Trains officers for the Indian Army.' },
    { collegeName: 'Naval Academy Ezhimala', state: 'Kerala', city: 'Kannur', course: ['Indian Navy Officer'], lastCutoff: 60, intake: 150, fees: '0 Lakh/year', averagePackage: '12 LPA', highestPackage: '18 LPA', placementRate: '100%', rating: 5.0, website: 'https://www.joinindiannavy.gov.in', description: 'Trains officers for the Indian Navy.' },
    { collegeName: 'Air Force Academy Hyderabad', state: 'Telangana', city: 'Hyderabad', course: ['Indian Air Force Officer', 'Air Force Technical Branch'], lastCutoff: 60, intake: 150, fees: '0 Lakh/year', averagePackage: '15 LPA', highestPackage: '20 LPA', placementRate: '100%', rating: 5.0, website: 'https://afcat.cdac.in', description: 'Trains officers for the Indian Air Force.' },

    // MAHARASHTRA - KOLHAPUR
    { collegeName: "DKTE Society's Textile and Engineering Institute", state: 'Maharashtra', city: 'Kolhapur', course: ['Software Engineer', 'Textile Engineering', 'Mechanical Engineering'], lastCutoff: 75, intake: 600, fees: '1.2 Lakh/year', averagePackage: '4 LPA', highestPackage: '10 LPA', placementRate: '80%', rating: 4.2, website: 'https://dkte.ac.in', description: 'Top engineering institute in Kolhapur region.' },
    { collegeName: 'TKIET Warananagar', state: 'Maharashtra', city: 'Kolhapur', course: ['Software Engineer', 'Mechanical Engineering', 'Civil Engineering'], lastCutoff: 68, intake: 400, fees: '1.0 Lakh/year', averagePackage: '3.5 LPA', highestPackage: '8 LPA', placementRate: '75%', rating: 4.0, website: 'https://www.tkietwarana.ac.in', description: 'Reputed engineering college with good campus.' },
    { collegeName: 'KIT College of Engineering Kolhapur', state: 'Maharashtra', city: 'Kolhapur', course: ['Software Engineer', 'Data Scientist', 'AI Engineer'], lastCutoff: 82, intake: 500, fees: '1.3 Lakh/year', averagePackage: '4.5 LPA', highestPackage: '12 LPA', placementRate: '85%', rating: 4.3, website: 'https://www.kitcoek.in', description: 'One of the best autonomous engineering colleges in Kolhapur.' },
    { collegeName: 'DY Patil College of Engineering Kolhapur', state: 'Maharashtra', city: 'Kolhapur', course: ['Software Engineer', 'AI Engineer', 'Cybersecurity Analyst'], lastCutoff: 78, intake: 600, fees: '1.1 Lakh/year', averagePackage: '4 LPA', highestPackage: '10 LPA', placementRate: '82%', rating: 4.1, website: 'https://coek.dypgroup.edu.in', description: 'Massive infrastructure and good placement record.' },
    { collegeName: 'SGI Kolhapur', state: 'Maharashtra', city: 'Kolhapur', course: ['Software Engineer', 'Web Developer', 'MBA'], lastCutoff: 65, intake: 800, fees: '1.4 Lakh/year', averagePackage: '3.5 LPA', highestPackage: '9 LPA', placementRate: '70%', rating: 3.9, website: 'https://www.sanjayghodawatuniversity.ac.in', description: 'Large integrated campus with multiple disciplines.' }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected...');

        // Clear existing data
        await Career.deleteMany({});
        await College.deleteMany({});
        console.log('Cleared existing careers and colleges...');

        // Insert new data
        const insertedCareers = await Career.insertMany(careers);
        const insertedColleges = await College.insertMany(colleges);

        console.log(`✅ Inserted ${insertedCareers.length} detailed careers`);
        console.log(`✅ Inserted ${insertedColleges.length} graded colleges`);
        console.log('🎉 Database scaled specifically for Multi-City processing successfully!');

        mongoose.disconnect();
    } catch (err) {
        console.error('Error seeding database:', err.message);
        process.exit(1);
    }
};

seedDB();
"""

with open(r'd:\career_craft\server\seed.js', 'w', encoding='utf-8') as f:
    f.write(original_seed)

print("seed.js successfully overwritten with proper formatting!")
