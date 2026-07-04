import { useLocation, Link } from 'react-router-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import api from '../../services/api';
import Sidebar from '../../components/Sidebar';

const Results = () => {
    const location = useLocation();
    const { results: initialCareers, profile, message: initialMessage } = location.state || {};
    const [careers] = useState(initialCareers || []);
    const [selectedCareer, setSelectedCareer] = useState(null);
    const [colleges, setColleges] = useState([]);
    const [loadingColleges, setLoadingColleges] = useState(false);
    const [collegeMessage, setCollegeMessage] = useState('');
    const [collegeTier, setCollegeTier] = useState('');
    const [activeCategory, setActiveCategory] = useState('Safe');
    const [showCareerDetail, setShowCareerDetail] = useState(null);
    const [collegeError, setCollegeError] = useState('');

    const fetchColleges = async (career) => {
        setLoadingColleges(true);
        setSelectedCareer(career);
        setColleges([]);
        setCollegeError('');
        try {
            // Using GET as per updated backend
            const res = await api.get(`/recommend/colleges`, {
                params: {
                    careerId: career._id,
                    city: profile.city,
                    state: profile.state,
                    marks: profile.marks
                }
            });

            const fetchedColleges = res.data.data || [];
            setColleges(fetchedColleges);
            setCollegeTier(res.data.tier || '');
            setCollegeMessage(res.data.message || `Best colleges found for ${career.careerName} in ${profile.city}`);

            // Auto-select best populated category
            const cats = ['Safe', 'Match', 'Dream'];
            for (const cat of cats) {
                if (fetchedColleges.some(c => c.categoryLabel === cat)) {
                    setActiveCategory(cat);
                    break;
                }
            }

            setTimeout(() => {
                document.getElementById('colleges-section')?.scrollIntoView({ behavior: 'smooth' });
            }, 150);
        } catch (err) {
            console.error('Failed to fetch colleges:', err);
            setCollegeError(err.response?.data?.message || 'No colleges found for this career in your city.');
        } finally {
            setLoadingColleges(false);
        }
    };

    if (!profile) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
                <div className="text-center p-10 bg-white rounded-3xl shadow-xl max-w-md border border-slate-100">
                    <div className="text-6xl mb-4">🎓</div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">No Assessment Data</h2>
                    <p className="text-gray-500 mb-6">We couldn't find your assessment results. Please complete the assessment to see recommendations.</p>
                    <Link to="/dashboard" className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all inline-block">
                        Start Assessment
                    </Link>
                </div>
            </div>
        );
    }

    const filteredColleges = colleges.filter(c => c.categoryLabel === activeCategory);
    const categoryCounts = {
        Safe: colleges.filter(c => c.categoryLabel === 'Safe').length,
        Match: colleges.filter(c => c.categoryLabel === 'Match').length,
        Dream: colleges.filter(c => c.categoryLabel === 'Dream').length,
    };

    const categoryConfig = {
        Safe:  { bg: 'bg-emerald-100', text: 'text-emerald-700', badge: 'bg-emerald-600', icon: '✅', label: 'Safe — Your score exceeds cutoff' },
        Match: { bg: 'bg-blue-100',    text: 'text-blue-700',    badge: 'bg-blue-600',    icon: '🎯', label: 'Match — You meet the cutoff' },
        Dream: { bg: 'bg-purple-100',  text: 'text-purple-700',  badge: 'bg-purple-600',  icon: '⭐', label: 'Dream — Slightly above cutoff' },
    };

    const tierBadge = {
        city:     { color: 'bg-green-100 text-green-700',  label: '📍 Your City' },
        state:    { color: 'bg-blue-100 text-blue-700',    label: '🗺️ Your State' },
        national: { color: 'bg-orange-100 text-orange-700', label: '🌏 National Results' },
    };

    return (
        <div className="flex min-h-screen bg-[#F8FAFC]">
            <Sidebar />
            <main className="flex-1 p-6 md:p-10 overflow-y-auto">
                <div className="max-w-7xl mx-auto">

                    {/* Header */}
                    <div className="mb-12 text-center relative">
                        <Motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs mb-4">
                            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
                            Results for {profile.fullName} · {parseFloat(profile.marks).toFixed(1)}% · {profile.city}
                        </Motion.div>
                        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
                            Your <span className="text-indigo-600">Career</span> Pathways
                        </h1>
                        <p className="text-gray-500 max-w-2xl mx-auto font-medium">
                            {initialMessage || `Tailored recommendations based on your selected interests.`}
                        </p>
                        <div className="mt-6 flex justify-center gap-4">
                            <span className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-black uppercase border border-emerald-100">
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg>
                                Saved to History
                            </span>
                        </div>
                    </div>

                    {/* Career Grid */}
                    <div className="mb-20">
                        {careers && careers.length > 0 ? (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {careers.map((career, idx) => (
                                    <Motion.div
                                        key={career._id || idx}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.07 }}
                                        className={`bg-white rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/50 border-2 transition-all group flex flex-col h-full relative overflow-hidden ${
                                            selectedCareer?._id === career._id ? 'border-indigo-600' : 'border-slate-100 hover:border-indigo-200'
                                        }`}
                                    >
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-full -z-0 opacity-40"></div>

                                        <div className="relative z-10 flex flex-col h-full">
                                            {/* Top row */}
                                            <div className="flex justify-between items-start mb-5">
                                                <div className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-200">
                                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                                    </svg>
                                                </div>
                                                <div className="text-right">
                                                    <span className="text-[10px] font-black text-slate-400 uppercase block">Min Score</span>
                                                    <span className="text-xl font-black text-indigo-600">{career.minMarks}%</span>
                                                </div>
                                            </div>

                                            <h3 className="text-xl font-black text-slate-900 mb-1">{career.careerName}</h3>
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                <span className="px-2 py-1 bg-slate-100 text-slate-500 rounded text-[10px] font-bold uppercase">{career.domain}</span>
                                                {career.subDomain && <span className="px-2 py-1 bg-indigo-50 text-indigo-600 rounded text-[10px] font-bold uppercase">{career.subDomain}</span>}
                                                <span className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded text-[10px] font-black uppercase border border-emerald-100"> Logical Match</span>
                                            </div>

                                            <p className="text-slate-500 text-sm mb-5 leading-relaxed line-clamp-2 italic flex-1">
                                                "{career.description}"
                                            </p>

                                            {/* Salary + Roles */}
                                            <div className="grid grid-cols-2 gap-3 mb-5">
                                                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                                                    <span className="text-[10px] font-black text-slate-400 uppercase block mb-1">💰 Avg Salary</span>
                                                    <span className="text-xs font-bold text-emerald-600">{career.averageSalary}</span>
                                                </div>
                                                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                                                    <span className="text-[10px] font-black text-slate-400 uppercase block mb-1">🚀 Highest</span>
                                                    <span className="text-xs font-bold text-purple-600 line-clamp-1">{career.highestSalary}</span>
                                                </div>
                                            </div>

                                            {/* Top Roles */}
                                            {career.roles && career.roles.length > 0 && (
                                                <div className="flex flex-wrap gap-2 mb-5">
                                                    {career.roles.slice(0, 3).map(r => (
                                                        <span key={r} className="px-3 py-1 bg-white border border-slate-200 text-slate-600 rounded-full text-[10px] font-bold shadow-sm">
                                                            {r}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}

                                            {/* Skills */}
                                            {career.requiredSkills && career.requiredSkills.length > 0 && (
                                                <div className="flex flex-wrap gap-1.5 mb-6">
                                                    {career.requiredSkills.slice(0, 4).map(skill => (
                                                        <span key={skill} className="px-2 py-1 bg-indigo-50 text-indigo-600 rounded text-[10px] font-bold">
                                                            {skill}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}

                                            {/* Action Buttons */}
                                            <div className="flex gap-3 mt-auto">
                                                <button
                                                    onClick={() => fetchColleges(career)}
                                                    className={`flex-1 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-lg ${
                                                        selectedCareer?._id === career._id
                                                            ? 'bg-indigo-600 text-white shadow-indigo-200'
                                                            : 'bg-slate-900 text-white hover:bg-indigo-600 shadow-slate-200 hover:shadow-indigo-200'
                                                    }`}
                                                >
                                                    {selectedCareer?._id === career._id ? '✅ View Colleges ↓' : '🏫 Find Colleges'}
                                                </button>
                                                <button
                                                    onClick={() => setShowCareerDetail(career)}
                                                    className="p-3.5 bg-white border border-slate-200 text-slate-400 rounded-2xl hover:text-indigo-600 hover:border-indigo-400 transition-all"
                                                    title="View career details"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    </Motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 bg-white rounded-[3rem] border-4 border-dashed border-slate-100">
                                <div className="text-6xl mb-4">🔍</div>
                                <h3 className="text-2xl font-bold text-slate-400 mb-2">No careers found</h3>
                                <p className="text-slate-400 mb-6">Try selecting different domains or adjusting your marks.</p>
                                <Link to="/dashboard" className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all inline-block">
                                    Try Different Selection
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Colleges Section */}
                    <div id="colleges-section" className="scroll-mt-10">
                        {selectedCareer ? (
                            <Motion.div
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-indigo-100 border border-slate-100"
                            >
                                {/* College Section Header */}
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
                                    <div className="space-y-2">
                                        <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                                            Colleges for {selectedCareer.careerName}
                                        </h2>
                                        <p className="text-slate-400 font-medium text-sm flex items-center gap-2">
                                            {collegeTier && tierBadge[collegeTier] && (
                                                <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${tierBadge[collegeTier].color}`}>
                                                    {tierBadge[collegeTier].label}
                                                </span>
                                            )}
                                            {collegeMessage}
                                        </p>
                                    </div>

                                    {/* Category Tabs */}
                                    <div className="flex bg-slate-100 p-1.5 rounded-[1.5rem] flex-shrink-0">
                                        {['Safe', 'Match', 'Dream'].map(cat => (
                                            <button
                                                key={cat}
                                                onClick={() => setActiveCategory(cat)}
                                                className={`px-5 py-2.5 rounded-[1.2rem] text-xs font-black uppercase tracking-widest transition-all flex items-center gap-1.5 ${
                                                    activeCategory === cat ? 'bg-white text-indigo-600 shadow-xl' : 'text-slate-400 hover:text-slate-600'
                                                }`}
                                            >
                                                {categoryConfig[cat].icon} {cat}
                                                {categoryCounts[cat] > 0 && (
                                                    <span className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-black ${
                                                        activeCategory === cat ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-500'
                                                    }`}>
                                                        {categoryCounts[cat]}
                                                    </span>
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Category description */}
                                {activeCategory && (
                                    <div className={`mb-6 px-4 py-2 rounded-xl text-xs font-bold ${categoryConfig[activeCategory].bg} ${categoryConfig[activeCategory].text}`}>
                                        {categoryConfig[activeCategory].label}
                                    </div>
                                )}

                                {/* College error */}
                                {collegeError && (
                                    <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-sm font-medium">
                                        ⚠️ {collegeError}
                                    </div>
                                )}

                                {/* College Loading */}
                                {loadingColleges ? (
                                    <div className="flex flex-col items-center justify-center py-20">
                                        <div className="w-14 h-14 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-6"></div>
                                        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Finding best colleges...</p>
                                    </div>
                                ) : (
                                    <div className="space-y-6">
                                        {filteredColleges.length > 0 ? (
                                            filteredColleges.map((college, idx) => (
                                                <Motion.div
                                                    key={college._id || idx}
                                                    initial={{ opacity: 0, x: -20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: idx * 0.08 }}
                                                    className="p-6 md:p-8 bg-slate-50 rounded-[2rem] border border-slate-100 hover:border-indigo-200 hover:bg-white transition-all flex flex-col md:flex-row justify-between gap-6 group"
                                                >
                                                    <div className="flex-1 space-y-3">
                                                        <div className="flex flex-wrap items-center gap-3">
                                                            <h4 className="text-xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
                                                                {college.collegeName}
                                                            </h4>
                                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${categoryConfig[activeCategory].bg} ${categoryConfig[activeCategory].text}`}>
                                                                {activeCategory}
                                                            </span>
                                                            <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-[10px] font-black uppercase tracking-wider border border-amber-100">
                                                                🏆 {college.ranking || "Top Rated"}
                                                            </span>
                                                        </div>

                                                        <div className="flex items-center gap-1.5 text-slate-400 font-bold text-sm">
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                                            </svg>
                                                            {college.city}, {college.state}
                                                        </div>

                                                        <div className="flex flex-wrap gap-4">
                                                            <div>
                                                                <span className="text-[10px] font-black text-slate-400 uppercase block mb-0.5">Cutoff</span>
                                                                <span className="text-sm font-bold text-slate-700">{college.lastCutoff}%</span>
                                                            </div>
                                                            <div>
                                                                <span className="text-[10px] font-black text-slate-400 uppercase block mb-0.5">Avg Package</span>
                                                                <span className="text-sm font-bold text-emerald-600">{college.averagePackage}</span>
                                                            </div>
                                                            <div>
                                                                <span className="text-[10px] font-black text-slate-400 uppercase block mb-0.5">Highest Pkg</span>
                                                                <span className="text-sm font-bold text-purple-600">{college.highestPackage}</span>
                                                            </div>
                                                            <div>
                                                                <span className="text-[10px] font-black text-slate-400 uppercase block mb-0.5">Placement</span>
                                                                <span className="text-sm font-bold text-blue-600">{college.placementRate}</span>
                                                            </div>
                                                            <div>
                                                                <span className="text-[10px] font-black text-slate-400 uppercase block mb-0.5">Rating</span>
                                                                <span className="text-sm font-bold text-amber-600">⭐ {college.rating}</span>
                                                            </div>
                                                        </div>

                                                        {college.description && (
                                                            <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{college.description}</p>
                                                        )}
                                                        
                                                        {college.facilities && college.facilities.length > 0 && (
                                                            <div className="flex flex-wrap gap-1.5 mt-2">
                                                                {college.facilities.slice(0, 3).map(fac => (
                                                                    <span key={fac} className="px-2 py-1 bg-slate-100 text-slate-500 rounded text-[9px] font-bold uppercase tracking-wider">
                                                                        + {fac}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="flex flex-col justify-between items-end gap-4 text-right flex-shrink-0">
                                                                                        <div>
                                                            <span className="text-[10px] font-black text-slate-400 uppercase block mb-1">Annual Fees</span>
                                                            <span className="text-xl font-black text-slate-900">{college.fees}</span>
                                                            <div className={`mt-1 text-[10px] font-black uppercase px-2 py-0.5 rounded-full inline-block ${college.probability === 'High' ? 'bg-emerald-100 text-emerald-700' : college.probability === 'Medium' ? 'bg-blue-100 text-blue-700' : 'bg-rose-100 text-rose-700'}`}>
                                                                Prob: {college.probability}
                                                            </div>
                                                        </div>
                                                        <a
                                                            href={college.website}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="px-6 py-3 bg-white border-2 border-slate-900 text-slate-900 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all shadow-md whitespace-nowrap"
                                                        >
                                                            🌐 Visit Website
                                                        </a>
                                                    </div>
                                                </Motion.div>
                                            ))
                                        ) : (
                                            <div className="text-center py-20 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200">
                                                <div className="text-4xl mb-3">{categoryConfig[activeCategory].icon}</div>
                                                <p className="text-slate-400 font-bold">No {activeCategory} colleges found.</p>
                                                <p className="text-slate-300 text-sm mt-1">Try another category above.</p>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </Motion.div>
                        ) : (
                            <div className="bg-indigo-600 rounded-[3rem] p-14 text-center text-white relative overflow-hidden shadow-2xl shadow-indigo-200">
                                <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                                    <div className="text-6xl">🏛️</div>
                                    <h2 className="text-3xl font-black tracking-tight">Find Your College</h2>
                                    <p className="text-indigo-100 font-medium text-lg">Select a career above to discover the best colleges matching your city, marks, and career path.</p>
                                    <div className="inline-flex items-center gap-3 px-8 py-4 bg-white text-indigo-600 rounded-2xl text-xs font-black uppercase tracking-widest animate-bounce cursor-default">
                                        ↑ Pick a career to start matching
                                    </div>
                                </div>
                                <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-40 -mt-40 blur-3xl"></div>
                                <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/5 rounded-full -ml-32 -mb-32 blur-2xl"></div>
                            </div>
                        )}
                    </div>

                    {/* Career Detail Modal */}
                    <AnimatePresence>
                        {showCareerDetail && (
                            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-md overflow-y-auto">
                                <Motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="bg-white rounded-[3rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative my-4"
                                >
                                    <button
                                        onClick={() => setShowCareerDetail(null)}
                                        className="absolute top-6 right-6 p-3 bg-slate-100 text-slate-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all z-20"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                        </svg>
                                    </button>

                                    <div className="p-8 md:p-12 space-y-10">
                                        {/* Career Header */}
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3 flex-wrap">
                                                <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg text-xs font-black uppercase tracking-widest">{showCareerDetail.domain}</span>
                                                {showCareerDetail.subDomain && <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-lg text-xs font-bold">{showCareerDetail.subDomain}</span>}
                                            </div>
                                            <h2 className="text-4xl md:text-5xl font-black text-slate-900">{showCareerDetail.careerName}</h2>
                                            <p className="text-lg text-slate-500 leading-relaxed italic">"{showCareerDetail.description}"</p>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                            {/* Left column */}
                                            <div className="space-y-8">
                                                {showCareerDetail.characteristics?.length > 0 && (
                                                    <div>
                                                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Ideal Characteristics</h4>
                                                        <div className="flex flex-wrap gap-2">
                                                            {showCareerDetail.characteristics.map(c => (
                                                                <span key={c} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold">{c}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {showCareerDetail.branches?.length > 0 && (
                                                    <div>
                                                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Specializations</h4>
                                                        <div className="space-y-2">
                                                            {showCareerDetail.branches.map(b => (
                                                                <div key={b} className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100 font-bold text-slate-700 text-sm">
                                                                    <div className="w-2 h-2 bg-indigo-500 rounded-full flex-shrink-0"></div>
                                                                    {b}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {showCareerDetail.roles?.length > 0 && (
                                                    <div>
                                                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Industry Roles</h4>
                                                        <div className="flex flex-wrap gap-2">
                                                            {showCareerDetail.roles.map(r => (
                                                                <span key={r} className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-100">{r}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Right column */}
                                            <div className="space-y-6">
                                                <div className="p-6 bg-indigo-600 rounded-[2.5rem] text-white space-y-4 shadow-xl shadow-indigo-100 relative overflow-hidden">
                                                    <div className="relative z-10">
                                                        <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Avg Salary</span>
                                                        <p className="text-3xl font-black">{showCareerDetail.averageSalary}</p>
                                                        <span className="text-[10px] font-black uppercase tracking-widest opacity-60 mt-2 block">Highest: {showCareerDetail.highestSalary}</span>
                                                    </div>
                                                    <div className="h-px bg-white/20 relative z-10"></div>
                                                    <div className="relative z-10">
                                                        <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Why This Career</span>
                                                        <p className="text-xs font-bold leading-relaxed">{showCareerDetail.whyThisCareer || 'Matches your academic and domain profile.'}</p>
                                                    </div>
                                                    <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 blur-xl"></div>
                                                </div>

                                                {showCareerDetail.advantages?.length > 0 && (
                                                    <div className="p-5 bg-emerald-50 rounded-3xl border border-emerald-100">
                                                        <h5 className="text-[10px] font-black text-emerald-700 uppercase mb-3 flex items-center gap-2">✅ Advantages</h5>
                                                        <ul className="text-xs font-semibold text-emerald-800 space-y-1.5">
                                                            {showCareerDetail.advantages.map(a => <li key={a} className="flex gap-2"><span>•</span>{a}</li>)}
                                                        </ul>
                                                    </div>
                                                )}

                                                {showCareerDetail.disadvantages?.length > 0 && (
                                                    <div className="p-5 bg-rose-50 rounded-3xl border border-rose-100">
                                                        <h5 className="text-[10px] font-black text-rose-700 uppercase mb-3 flex items-center gap-2">⚠️ Challenges</h5>
                                                        <ul className="text-xs font-semibold text-rose-800 space-y-1.5">
                                                            {showCareerDetail.disadvantages.map(d => <li key={d} className="flex gap-2"><span>•</span>{d}</li>)}
                                                        </ul>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Skills + CTA */}
                                        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                                            <div className="flex-1">
                                                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Required Skills</h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {showCareerDetail.requiredSkills?.map(s => (
                                                        <span key={s} className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-xs font-bold border border-indigo-100">{s}</span>
                                                    ))}
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => { setShowCareerDetail(null); fetchColleges(showCareerDetail); }}
                                                className="w-full md:w-auto px-8 py-4 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl hover:bg-indigo-600 transition-all flex items-center justify-center gap-3 flex-shrink-0"
                                            >
                                                🏫 Find Best Colleges
                                            </button>
                                        </div>
                                    </div>
                                </Motion.div>
                            </div>
                        )}
                    </AnimatePresence>

                    {/* Bottom CTA */}
                    <div className="mt-16 text-center">
                        <Link
                            to="/dashboard"
                            className="inline-flex items-center gap-3 px-10 py-4 bg-white border border-slate-200 text-slate-500 rounded-3xl font-black text-sm uppercase tracking-[0.15em] hover:text-slate-900 hover:border-slate-900 transition-all shadow-sm"
                        >
                            ↺ Restart Assessment
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Results;
