import { motion } from 'framer-motion';
import { useState, useEffect, useMemo } from 'react';
import api from '../../../services/api';

const educationLevels = [
    { group: 'School', options: ['10th', '12th Science', '12th Commerce', '12th Arts'] },
    { group: 'Undergraduate (UG)', options: ['B.Tech / BE', 'B.Com', 'BBA', 'BA', 'BSc'] },
    { group: 'Postgraduate (PG)', options: ['M.Tech', 'MBA', 'M.Com', 'MA', 'MSc'] }
];

const PersonalInfo = ({ values, handleChange, nextStep }) => {
    const [locations, setLocations] = useState([]);
    const availableCities = useMemo(() => {
        if (values.state) {
            const stateData = locations.find(l => l.state === values.state);
            return stateData ? stateData.cities : [];
        }
        return [];
    }, [values.state, locations]);

    const isValid = values.fullName && values.education && values.state && values.city;

    useEffect(() => {
        const fetchLocations = async () => {
            try {
                const res = await api.get('/recommend/locations');
                setLocations(res.data.data);
            } catch (err) {
                console.error('Failed to fetch locations', err);
            }
        };
        fetchLocations();
    }, []);

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Personal Information</h2>
                <p className="text-gray-500 text-sm">Tell us about yourself and your education.</p>
            </div>

            <div className="space-y-5">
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
                    <div className="relative">
                        <select
                            value={values.education}
                            onChange={handleChange('education')}
                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none appearance-none transition-all"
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
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-2">State</label>
                        <div className="relative">
                            <select
                                value={values.state}
                                onChange={(e) => {
                                    handleChange('state')(e);
                                    handleChange('city')({ target: { value: '' } });
                                }}
                                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none appearance-none transition-all"
                            >
                                <option value="">Select State</option>
                                {locations.map(loc => (
                                    <option key={loc.state} value={loc.state}>{loc.state}</option>
                                ))}
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </div>
                        </div>
                    </div>
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-2">City</label>
                        <div className="relative">
                            <select
                                value={values.city}
                                onChange={handleChange('city')}
                                disabled={!values.state}
                                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none appearance-none transition-all disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                            >
                                <option value="">Select City</option>
                                {availableCities.map(city => (
                                    <option key={city} value={city}>{city}</option>
                                ))}
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-10 flex justify-end">
                <motion.button
                    whileHover={isValid ? { scale: 1.02 } : {}}
                    whileTap={isValid ? { scale: 0.98 } : {}}
                    onClick={nextStep}
                    disabled={!isValid}
                    className={`px-10 py-4 rounded-xl text-white font-bold text-lg shadow-lg transition-all ${isValid ? 'bg-gradient-to-r from-indigo-600 to-blue-600 hover:shadow-indigo-500/25' : 'bg-gray-300 cursor-not-allowed'}`}
                >
                    Next Step
                </motion.button>
            </div>
        </div>
    );
};

export default PersonalInfo;
