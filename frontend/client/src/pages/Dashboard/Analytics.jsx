import { motion as Motion } from 'framer-motion';
import Sidebar from '../../components/Sidebar';
import { HiOutlineDownload, HiOutlineTrendingUp, HiOutlineLightningBolt, HiOutlineBriefcase } from 'react-icons/hi';

const Analytics = () => {
    const stats = [
        { label: 'Profile Completion', value: '85%', icon: <HiOutlineLightningBolt />, color: 'text-amber-600', bg: 'bg-amber-50' },
        { label: 'Recommended Careers', value: '12', icon: <HiOutlineBriefcase />, color: 'text-indigo-600', bg: 'bg-indigo-50' },
        { label: 'Search Intensity', value: 'High', icon: <HiOutlineTrendingUp />, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    ];

    const generateReport = () => {
        alert('Generating your professional career report... (PDF Download Started)');
    };

    return (
        <div className="flex min-h-screen bg-[#F8FAFC]">
            <Sidebar />
            <main className="flex-1 p-6 md:p-12 overflow-y-auto font-poppins">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
                        <div>
                            <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">
                                Insights & <span className="text-indigo-600">Analytics</span>
                            </h1>
                            <p className="text-slate-500 font-medium">Track your progress and download your career reports.</p>
                        </div>
                        <button 
                            onClick={generateReport}
                            className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold text-sm hover:bg-indigo-600 transition-all shadow-lg shadow-slate-200"
                        >
                            <HiOutlineDownload className="w-5 h-5" />
                            Download PDF Report
                        </button>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                        {stats.map((stat, idx) => (
                            <Motion.div 
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-5"
                            >
                                <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center text-2xl`}>
                                    {stat.icon}
                                </div>
                                <div>
                                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                                    <p className="text-2xl font-black text-slate-900">{stat.value}</p>
                                </div>
                            </Motion.div>
                        ))}
                    </div>

                    {/* Charts Section (Visual Mockup) */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                            <h3 className="text-xl font-bold text-slate-900 mb-6">Domain Interest Trend</h3>
                            <div className="h-64 bg-slate-50 rounded-3xl flex items-end justify-around p-6">
                                {[40, 70, 45, 90, 65, 80].map((h, i) => (
                                    <Motion.div 
                                        key={i}
                                        initial={{ height: 0 }}
                                        animate={{ height: `${h}%` }}
                                        transition={{ duration: 1, delay: i * 0.1 }}
                                        className="w-8 bg-indigo-600 rounded-t-lg relative group"
                                    >
                                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                            {h}%
                                        </div>
                                    </Motion.div>
                                ))}
                            </div>
                            <div className="flex justify-around mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                                <span>Tech</span>
                                <span>Med</span>
                                <span>Comm</span>
                                <span>Law</span>
                                <span>Arts</span>
                                <span>Design</span>
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                            <h3 className="text-xl font-bold text-slate-900 mb-6">Career Matching Score</h3>
                            <div className="space-y-6">
                                {[
                                    { name: 'Software Engineer', score: 95, color: 'bg-emerald-500' },
                                    { name: 'Data Scientist', score: 82, color: 'bg-indigo-500' },
                                    { name: 'UI/UX Designer', score: 75, color: 'bg-amber-500' },
                                    { name: 'Product Manager', score: 68, color: 'bg-rose-500' },
                                ].map((c, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between text-sm font-bold mb-2">
                                            <span className="text-slate-700">{c.name}</span>
                                            <span className="text-slate-400">{c.score}% Match</span>
                                        </div>
                                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                            <Motion.div 
                                                initial={{ width: 0 }}
                                                animate={{ width: `${c.score}%` }}
                                                transition={{ duration: 1, delay: i * 0.2 }}
                                                className={`h-full ${c.color}`}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Detailed Analysis Banner */}
                    <div className="mt-12 p-10 bg-indigo-600 rounded-[3rem] text-white relative overflow-hidden shadow-2xl shadow-indigo-100">
                        <div className="relative z-10">
                            <h3 className="text-2xl font-black mb-4 tracking-tight">Your Career DNA is Technical & Creative</h3>
                            <p className="text-indigo-100 max-w-xl font-medium leading-relaxed mb-6">
                                Based on your performance (92%) and domain interest in Technology and Design, you show a high aptitude for roles that blend problem-solving with visual aesthetics.
                            </p>
                            <div className="flex gap-4">
                                <span className="px-4 py-2 bg-white/20 rounded-xl text-xs font-bold backdrop-blur-md">Top 5% of Applicants</span>
                                <span className="px-4 py-2 bg-white/20 rounded-xl text-xs font-bold backdrop-blur-md">Highly Analytical</span>
                            </div>
                        </div>
                        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-40 -mt-40 blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/5 rounded-full -ml-32 -mb-32 blur-2xl"></div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Analytics;
