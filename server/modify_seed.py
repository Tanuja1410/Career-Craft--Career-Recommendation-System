import re

# Read original seed.js
with open(r'd:\career_craft\server\seed.js', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update educationRequired for all careers
content = re.sub(r"educationRequired:\s*'([^']+)'", r"educationRequired: ['\1']", content)

# 2. Add averagePackage and highestPackage to existing colleges
# find: fees: '...', placementRate: '...'
# replace: fees: '...', averagePackage: '6 LPA', highestPackage: '12 LPA', placementRate: '...'
content = re.sub(r"(fees:\s*'[^']+',)", r"\1 averagePackage: '6 LPA', highestPackage: '15 LPA',", content)

# 3. Add Defense Careers
defense_careers = """
    // --- DEFENSE ---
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
"""

# Replace the closing bracket of careers with the new ones
content = content.replace("    }\n];", defense_careers)

# 4. Add Kolhapur Colleges and Defense Academies
new_colleges = """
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
"""

content = content.replace("    }\n];", new_colleges)

with open(r'd:\career_craft\server\seed.js', 'w', encoding='utf-8') as f:
    f.write(content)

print("seed.js updated successfully")
