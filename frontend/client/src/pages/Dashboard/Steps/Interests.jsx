import { motion as Motion } from 'framer-motion';

const domains = [
    { name: 'Technology', icon: '💻' },
    { name: 'Medical', icon: '🩺' },
    { name: 'Commerce', icon: '📈' },
    { name: 'Arts', icon: '🎨' },
    { name: 'Law', icon: '⚖️' },
    { name: 'Defense', icon: '🎖️' },
    { name: 'Sports', icon: '⚽' },
    { name: 'Education', icon: '🎓' },
    { name: 'Entrepreneurship', icon: '🚀' },
    { name: 'Media', icon: '🎥' },
    { name: 'Hospitality', icon: '🏨' },
    { name: 'Design', icon: '✏️' }
];

const Interests = ({ values, handleToggle, nextStep, prevStep }) => {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Select Your Interests</h2>
                <p className="text-gray-500 text-sm">Choose at least one category that interests you.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar p-2">
                {domains.map((domain) => (
                    <Motion.div
                        key={domain.name}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleToggle(domain.name)}
                        className={`p-5 rounded-[2rem] border-2 cursor-pointer transition-all flex flex-col items-center justify-center text-center gap-3
                            ${values.interests.includes(domain.name)
                                ? 'bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-100'
                                : 'bg-white text-slate-600 border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/30'
                            }`}
                    >
                        <span className="text-3xl">{domain.icon}</span>
                        <span className="text-xs font-black uppercase tracking-widest">{domain.name}</span>
                    </Motion.div>
                ))}
            </div>

            <div className="mt-10 flex justify-between items-center">
                <button
                    onClick={prevStep}
                    className="text-slate-400 font-bold hover:text-slate-700 transition-colors"
                >
                    Back
                </button>
                <button
                    onClick={nextStep}
                    disabled={values.interests.length === 0}
                    className={`px-10 py-4 rounded-xl text-white font-bold text-lg shadow-lg transition-all ${values.interests.length > 0 ? 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-200' : 'bg-gray-300 cursor-not-allowed'}`}
                >
                    Next Step
                </button>
            </div>
        </div>
    );
};

export default Interests;
