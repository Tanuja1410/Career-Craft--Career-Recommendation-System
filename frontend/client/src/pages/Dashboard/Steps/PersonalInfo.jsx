

const educationLevels = [
    { group: 'School', options: ['10th', '12th Science', '12th Commerce', '12th Arts'] },
    { group: 'Undergraduate (UG)', options: ['B.Tech / BE', 'B.Com', 'BBA', 'BA', 'BSc', 'Diploma'] },
    { group: 'Postgraduate (PG)', options: ['M.Tech', 'MBA', 'M.Com', 'MA', 'MSc'] }
];

const statesOfIndia = ["Maharashtra"];

const maharashtraDistricts = [
    "Ahmednagar", "Akola", "Amravati", "Beed", "Bhandara", "Buldhana", 
    "Chandrapur", "Chhatrapati Sambhajinagar", "Dhule", "Gadchiroli", 
    "Gondia", "Hingoli", "Jalgaon", "Jalna", "Kolhapur", "Latur", 
    "Mumbai City", "Mumbai Suburban", "Nagpur", "Nanded", "Nandurbar", 
    "Nashik", "Dharashiv", "Palghar", "Parbhani", "Pune", "Raigad", 
    "Ratnagiri", "Sangli", "Satara", "Sindhudurg", "Solapur", "Thane", 
    "Wardha", "Washim", "Yavatmal"
];

const PersonalInfo = ({ values, handleChange, nextStep }) => {
    // Auto-set Maharashtra if not set
    if (!values.state) {
        const e = { target: { value: 'Maharashtra' } };
        handleChange('state')(e);
    }

    const isValid = values.fullName && values.education && values.state && values.city;

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Personal Information</h2>
                <p className="text-gray-500 text-sm">Tell us about yourself and your current education level.</p>
            </div>

            <div className="space-y-4">
                <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-2">Full Name</label>
                    <input
                        type="text"
                        value={values.fullName}
                        onChange={handleChange('fullName')}
                        className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all"
                        placeholder="e.g. John Doe"
                    />
                </div>

                <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-2">Current Education Level</label>
                    <select
                        value={values.education}
                        onChange={handleChange('education')}
                        className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all appearance-none"
                    >
                        <option value="">Select Education</option>
                        {educationLevels.map(group => (
                            <optgroup key={group.group} label={group.group}>
                                {group.options.map(opt => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </optgroup>
                        ))}
                    </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-2">State</label>
                        <select
                            value={values.state}
                            onChange={handleChange('state')}
                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all appearance-none"
                        >
                            {statesOfIndia.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-2">District / City</label>
                        <select
                            value={values.city}
                            onChange={handleChange('city')}
                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all appearance-none"
                        >
                            <option value="">Select District</option>
                            {maharashtraDistricts.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            <div className="mt-10 flex justify-end">
                <button
                    onClick={nextStep}
                    disabled={!isValid}
                    className={`px-10 py-4 rounded-xl text-white font-bold text-lg shadow-lg transition-all ${isValid ? 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-200' : 'bg-gray-300 cursor-not-allowed'}`}
                >
                    Next Step
                </button>
            </div>
        </div>
    );
};

export default PersonalInfo;
