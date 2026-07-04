import { motion } from 'framer-motion';

const Review = ({ values, prevStep, submit, loading }) => {
    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-black text-gray-900 mb-2">Review Your Profile</h2>
                <p className="text-gray-500 text-sm font-medium">Verify your details before we generate your custom career roadmap.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Personal Info Summary */}
                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col gap-1">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Personal & Location</span>
                    <h4 className="text-lg font-bold text-slate-800">{values.fullName}</h4>
                    <p className="text-sm text-slate-500 font-medium">{values.city}, {values.state}</p>
                </div>

                {/* Education Summary */}
                <div className="p-6 bg-indigo-50 rounded-3xl border border-indigo-100 flex flex-col gap-1">
                    <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Current Education</span>
                    <h4 className="text-lg font-bold text-indigo-900">{values.education}</h4>
                    <p className="text-sm text-indigo-600 font-bold">Score: {values.marks}%</p>
                </div>

                {/* Interests Summary */}
                <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-3">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Broad Domains</span>
                        <div className="flex flex-wrap gap-2 text-slate-800">
                            {values.domain.map((d) => (
                                <span key={d} className="px-3 py-1.5 bg-slate-100/50 rounded-xl text-[10px] font-bold border border-slate-200">
                                    {d}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="p-6 bg-indigo-50/30 rounded-3xl border border-indigo-100/50 shadow-sm flex flex-col gap-3">
                        <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Specializations</span>
                        <div className="flex flex-wrap gap-2 text-indigo-800">
                            {values.subDomain.map((sd) => (
                                <span key={sd} className="px-3 py-1.5 bg-indigo-50 rounded-xl text-[10px] font-bold border border-indigo-100">
                                    {sd}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <p className="text-amber-800 text-xs font-semibold leading-relaxed">
                    Check your details carefully. Accurate information ensures the most relevant career and college recommendations.
                </p>
            </div>

            <div className="mt-10 flex items-center justify-between pt-6 border-t border-slate-100">
                <button
                    onClick={prevStep}
                    disabled={loading}
                    className="text-slate-400 font-bold hover:text-slate-900 transition-colors px-4"
                >
                    Edit Details
                </button>
                
                <motion.button
                    whileHover={!loading ? { scale: 1.02 } : {}}
                    whileTap={!loading ? { scale: 0.98 } : {}}
                    onClick={submit}
                    disabled={loading}
                    className={`px-12 py-5 rounded-[2rem] text-white font-black text-lg shadow-2xl shadow-indigo-200 transition-all flex items-center gap-3
                        ${!loading ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-slate-300 cursor-not-allowed'}`}
                >
                    {loading ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>Analyzing...</span>
                        </>
                    ) : (
                        <>
                            <span>Generate Roadmap</span>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
                        </>
                    )}
                </motion.button>
            </div>
        </div>
    );
};

export default Review;
