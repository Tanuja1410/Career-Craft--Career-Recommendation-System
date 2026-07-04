import { motion as Motion } from 'framer-motion';

const AcademicDetails = ({ values, handleChange, prevStep, submit, loading }) => {
    // Marks are now optional
    const isValid = values.marks === '' || (values.marks >= 0 && values.marks <= 100);

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Academic Performance</h2>
                <p className="text-gray-500 text-sm">Enter your overall percentage (optional) to improve recommendations.</p>
            </div>

            <div className="space-y-8">
                <div className="relative">
                    <label className="block text-gray-700 text-sm font-semibold mb-3">Overall Percentage (Optional)</label>
                    <div className="relative">
                        <input
                            type="number"
                            value={values.marks}
                            onChange={handleChange('marks')}
                            className="w-full p-6 text-3xl font-black bg-slate-50 border border-slate-200 rounded-[2rem] focus:ring-4 focus:ring-indigo-100 focus:bg-white outline-none transition-all text-indigo-600 placeholder:text-slate-200"
                            placeholder="Optional"
                            min="0"
                            max="100"
                            step="0.01"
                        />
                        <div className="absolute right-8 top-1/2 -translate-y-1/2 text-4xl font-black text-slate-200">%</div>
                    </div>
                    {values.marks !== '' && (values.marks < 0 || values.marks > 100) && (
                        <p className="text-rose-500 text-xs font-bold mt-3 px-2">⚠️ Please enter a valid percentage between 0 and 100</p>
                    )}
                </div>

                <div className="p-6 bg-indigo-50 rounded-[2rem] border border-indigo-100 flex items-start gap-4">
                    <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-indigo-100">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <div className="space-y-1">
                        <h3 className="font-bold text-indigo-900 text-sm">Smart Recommendation Engine</h3>
                        <p className="text-indigo-800 text-xs leading-relaxed font-medium">
                            {values.marks === '' 
                                ? "You haven't entered marks. We'll use your interests and region to find the best colleges."
                                : "Your scores help our AI understand your academic strength and match you with colleges where you have the highest probability of admission."
                            }
                        </p>
                    </div>
                </div>
            </div>

            <div className="mt-12 flex justify-between items-center pt-6 border-t border-slate-50">
                <button
                    onClick={prevStep}
                    className="text-slate-400 font-bold hover:text-slate-700 transition-colors"
                    disabled={loading}
                >
                    Back
                </button>
                <div className="relative">
                    <Motion.button
                        whileHover={isValid && !loading ? { scale: 1.02 } : {}}
                        whileTap={isValid && !loading ? { scale: 0.98 } : {}}
                        onClick={submit}
                        disabled={!isValid || loading}
                        className={`px-12 py-5 rounded-[1.5rem] text-white font-black text-lg shadow-xl transition-all flex items-center gap-4
                            ${isValid && !loading ? 'bg-gradient-to-r from-indigo-700 to-purple-700 hover:shadow-indigo-500/40' : 'bg-gray-300 cursor-not-allowed'}`}
                    >
                        {loading ? (
                            <>
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                <span>Generating...</span>
                            </>
                        ) : (
                            <>
                                <span>Get Recommendations</span>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
                            </>
                        )}
                    </Motion.button>
                </div>
            </div>
        </div>
    );
};

export default AcademicDetails;
