import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

// Domain icons mapping
const domainIcons = {
    'Technology':       '💻',
    'Medical':          '🏥',
    'Commerce':         '💼',
    'Finance':          '📈',
    'Law':              '⚖️',
    'Design':           '🎨',
    'Government':       '🏛️',
    'Defense':          '🛡️',
    'Education':        '📚',
    'Sports':           '🏆',
    'Hospitality':      '🏨',
    'Media':            '📡',
    'Arts':             '🎭',
    'Entrepreneurship': '🚀',
};

// All domains with subdomains — matches exactly what's stored in Career.domain / Career.subDomain in DB
const domainsData = {
    'Technology':       ['Software Development', 'AI/ML', 'Data Science', 'Cybersecurity', 'Cloud Computing', 'Blockchain'],
    'Medical':          ['Doctor (MBBS)', 'BDS', 'Pharmacy', 'Nursing', 'Physiotherapy', 'Radiology', 'Medical Research'],
    'Commerce':         ['Accounting', 'Finance', 'Marketing', 'E-commerce', 'Human Resources'],
    'Finance':          ['Investment Banking', 'Stock Trading', 'Wealth Management', 'Insurance'],
    'Law':              ['Corporate Law', 'Criminal Law', 'Civil Law', 'Cyber Law'],
    'Design':           ['Graphic Design', 'Interior Design', 'Fashion Design', 'Animation', 'Photography'],
    'Government':       ['Civil Services', 'Banking', 'Central Services', 'State Services', 'Railways', 'Law Enforcement'],
    'Defense':          ['Army', 'Navy', 'Air Force', 'Paramilitary'],
    'Education':        ['Teaching', 'Research', 'Career Guidance'],
    'Sports':           ['Athlete', 'Coaching', 'Sports Management'],
    'Hospitality':      ['Hotel Management', 'Tourism', 'Culinary Arts'],
    'Media':            ['Mass Communication', 'Digital Media', 'Film Making', 'Advertising'],
    'Arts':             ['Psychology', 'Literature', 'Social Work'],
    'Entrepreneurship': ['Startup Management', 'Innovation', 'Social Entrepreneurship'],
};

const Interests = ({ values, nextStep, prevStep, setFormData }) => {
    const [view, setView] = useState('domains'); // 'domains' or 'subdomains'
    const [selectedDomain, setSelectedDomain] = useState(null);

    const isDomainSelected = (d) => values.domain === d;
    const isSubDomainSelected = (sd) => values.subDomain === sd;

    const handleDomainClick = (d) => {
        setSelectedDomain(d);
        setFormData(prev => ({ ...prev, domain: d, subDomain: '' })); // Reset subdomain when domain changes
        setView('subdomains');
    };

    const handleSubDomainClick = (sd) => {
        setFormData(prev => ({ ...prev, subDomain: sd }));
    };

    const isValid = values.domain && values.subDomain;

    const allDomains = Object.keys(domainsData);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">
                        {view === 'domains' ? 'Select Domain of Interest' : `Specialization in ${selectedDomain}`}
                    </h2>
                    <p className="text-gray-500 text-sm">
                        {view === 'domains' ? 'Choose the primary field that interests you.' : 'Select a specific area within this domain.'}
                    </p>
                </div>
                {view === 'subdomains' && (
                    <button
                        onClick={() => setView('domains')}
                        className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100 transition-all flex items-center gap-1"
                    >
                        ← Change Domain
                    </button>
                )}
            </div>

            {/* Selected summary */}
            {values.domain && (
                <div className="flex flex-wrap gap-2">
                    <span
                        onClick={() => setView('domains')}
                        className="px-3 py-1 bg-indigo-600 text-white rounded-full text-xs font-bold cursor-pointer hover:bg-indigo-700 transition-all flex items-center gap-1"
                    >
                        {domainIcons[values.domain]} {values.domain}
                    </span>
                    {values.subDomain && (
                        <span
                            className="px-3 py-1 bg-green-600 text-white rounded-full text-xs font-bold flex items-center gap-1"
                        >
                            🎯 {values.subDomain}
                        </span>
                    )}
                </div>
            )}

            <div className="min-h-[400px]">
                <AnimatePresence mode="wait">
                    {view === 'domains' ? (
                        <motion.div
                            key="domains_grid"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 max-h-[450px] overflow-y-auto pr-2"
                        >
                            {allDomains.map((domain) => (
                                <motion.div
                                    key={domain}
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    onClick={() => handleDomainClick(domain)}
                                    className={`p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 flex flex-col items-center justify-center text-center gap-2
                                        ${isDomainSelected(domain)
                                            ? 'bg-indigo-50 border-indigo-600 shadow-md shadow-indigo-100'
                                            : 'bg-gray-50 text-gray-600 border-gray-100 hover:border-indigo-300 hover:bg-indigo-50/30'
                                        }`}
                                >
                                    <span className="text-2xl">{domainIcons[domain]}</span>
                                    <span className={`text-xs font-bold leading-tight ${isDomainSelected(domain) ? 'text-indigo-700' : 'text-gray-700'}`}>
                                        {domain}
                                    </span>
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="subdomains_grid"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-2"
                        >
                            {(domainsData[selectedDomain] || []).map((sd) => (
                                <motion.div
                                    key={sd}
                                    whileHover={{ scale: 1.01 }}
                                    onClick={() => handleSubDomainClick(sd)}
                                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between group
                                        ${isSubDomainSelected(sd)
                                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg'
                                            : 'bg-white text-gray-600 border-gray-100 hover:border-indigo-200'
                                        }`}
                                >
                                    <span className="font-bold text-sm">{sd}</span>
                                    <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all flex-shrink-0 ${isSubDomainSelected(sd) ? 'bg-white border-white text-indigo-600' : 'bg-gray-50 border-gray-200'}`}>
                                        {isSubDomainSelected(sd) && '✓'}
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="mt-6 flex items-center justify-between pt-6 border-t border-slate-100">
                <button
                    onClick={prevStep}
                    className="text-gray-400 font-bold hover:text-gray-600 transition-colors uppercase text-xs tracking-widest"
                >
                    ← Back
                </button>
                <div className="flex items-center gap-4">
                    {view === 'subdomains' && (
                        <span className="text-xs font-bold text-slate-400 italic">
                            {values.subDomain?.length || 0} specialization(s) selected
                        </span>
                    )}
                    <motion.button
                        whileHover={isValid ? { scale: 1.02 } : {}}
                        whileTap={isValid ? { scale: 0.98 } : {}}
                        onClick={nextStep}
                        disabled={!isValid}
                        className={`px-10 py-4 rounded-2xl text-white font-black text-sm uppercase tracking-widest shadow-xl transition-all ${isValid ? 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-200' : 'bg-slate-200 cursor-not-allowed text-slate-400'}`}
                    >
                        Next: Academics →
                    </motion.button>
                </div>
            </div>
        </div>
    );
};

export default Interests;
