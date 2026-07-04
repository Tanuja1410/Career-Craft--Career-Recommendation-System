import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const AcademicDetails = ({ values, handleChange, prevStep, nextStep, loading }) => {
    const [inputType, setInputType] = useState('Percentage');
    const [inputValue, setInputValue] = useState('');
    const [maxMarks, setMaxMarks] = useState('');

    useEffect(() => {
        let parsedVal = parseFloat(inputValue);
        if (isNaN(parsedVal)) {
            handleChange('marks')({ target: { value: '' } });
            return;
        }

        if (inputType === 'Percentage') {
            handleChange('marks')({ target: { value: parsedVal } });
        } else if (inputType === 'CGPA') {
            handleChange('marks')({ target: { value: parsedVal * 10 } });
        } else if (inputType === 'Marks') {
            let max = parseFloat(maxMarks);
            if (!isNaN(max) && max > 0) {
                let p = (parsedVal / max) * 100;
                handleChange('marks')({ target: { value: p } });
            } else {
                handleChange('marks')({ target: { value: '' } });
            }
        }
    }, [inputValue, inputType, maxMarks, handleChange]);

    const isValid = values.marks !== '' && values.marks >= 0 && values.marks <= 100;

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Academic Performance</h2>
                <p className="text-gray-500 text-sm">Tell us about your scores. We support multiple formats.</p>
            </div>

            <div className="space-y-6">
                <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-2">Input Method</label>
                    <div className="grid grid-cols-3 gap-2">
                        {['Percentage', 'CGPA', 'Marks'].map((type) => (
                            <button
                                key={type}
                                onClick={() => {
                                    setInputType(type);
                                    setInputValue('');
                                    setMaxMarks('');
                                }}
                                className={`py-3 px-2 rounded-xl text-sm font-bold border-2 transition-all
                                    ${inputType === type 
                                        ? 'bg-indigo-600 text-white border-indigo-600' 
                                        : 'bg-white text-gray-600 border-gray-100 hover:border-indigo-200'}`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 space-y-4">
                    {inputType === 'Percentage' && (
                        <div>
                            <label className="block text-gray-700 text-sm font-semibold mb-2">Overall Percentage (%)</label>
                            <input
                                type="number"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-xl font-bold"
                                placeholder="e.g. 85.50"
                                min="0"
                                max="100"
                            />
                        </div>
                    )}
                    {inputType === 'CGPA' && (
                        <div>
                            <label className="block text-gray-700 text-sm font-semibold mb-2">CGPA / Pointer</label>
                            <input
                                type="number"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-xl font-bold"
                                placeholder="e.g. 9.2"
                                min="0"
                                max="10"
                            />
                        </div>
                    )}
                    {inputType === 'Marks' && (
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-gray-700 text-sm font-semibold mb-2">Obtained</label>
                                <input
                                    type="number"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-xl font-bold"
                                    placeholder="e.g. 480"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-semibold mb-2">Total</label>
                                <input
                                    type="number"
                                    value={maxMarks}
                                    onChange={(e) => setMaxMarks(e.target.value)}
                                    className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-xl font-bold"
                                    placeholder="e.g. 600"
                                />
                            </div>
                        </div>
                    )}

                    {isValid && (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-green-50 text-green-700 p-3 rounded-lg border border-green-100 flex items-center justify-between"
                        >
                            <span className="text-sm font-medium">Calculated Score:</span>
                            <span className="text-xl font-black">{parseFloat(values.marks).toFixed(2)}%</span>
                        </motion.div>
                    )}
                </div>

                <div className="flex items-center gap-3 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                    <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <p className="text-indigo-800 text-xs leading-relaxed">
                        Our recommendation engine requires scores in percentage. We've automated the conversion for you.
                    </p>
                </div>
            </div>

            <div className="mt-10 flex items-center justify-between">
                <button
                    onClick={prevStep}
                    disabled={loading}
                    className="text-gray-500 font-semibold hover:text-gray-800 transition-colors"
                >
                    Back to Selection
                </button>
                <div className="relative">
                    <motion.button
                        whileHover={isValid && !loading ? { scale: 1.02 } : {}}
                        whileTap={isValid && !loading ? { scale: 0.98 } : {}}
                        onClick={nextStep}
                        disabled={!isValid || loading}
                        className={`px-10 py-5 rounded-xl text-white font-black text-lg shadow-xl transition-all flex items-center gap-3
                            ${isValid && !loading ? 'bg-gradient-to-r from-indigo-700 to-purple-700 hover:shadow-indigo-500/40' : 'bg-gray-300 cursor-not-allowed'}`}
                    >
                        <span>Review Profile</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
                    </motion.button>
                </div>
            </div>
        </div>
    );
};

export default AcademicDetails;
