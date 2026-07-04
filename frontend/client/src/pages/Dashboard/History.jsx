import { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../../components/Sidebar';
import api from '../../services/api';
import { HiOutlineClock, HiOutlineTrash, HiOutlineChevronRight } from 'react-icons/hi';

const History = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchHistory = async () => {
        try {
            setLoading(true);
            const res = await api.get('/api/recommend/history');
            setHistory(res.data.data);
        } catch (err) {
            console.error('Failed to load history:', err);
        } finally {
            setLoading(false);
        }
    };

    const clearHistory = async () => {
        if (!window.confirm('Are you sure you want to clear your entire history?')) return;
        try {
            await api.delete('/api/recommend/history');
            setHistory([]);
        } catch (err) {
            console.error('Failed to clear history:', err);
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    return (
        <div className="flex bg-slate-50 min-h-screen font-poppins">
            <Sidebar />
            <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
                <div className="max-w-5xl mx-auto">
                    <header className="flex justify-between items-end mb-12">
                        <div>
                            <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">My <span className="text-indigo-600">History</span></h1>
                            <p className="text-slate-500 font-medium">Revisit your past career explorations and college matches.</p>
                        </div>
                        {history.length > 0 && (
                            <button 
                                onClick={clearHistory}
                                className="flex items-center gap-2 px-4 py-2 text-red-500 hover:bg-red-50 rounded-xl transition-all font-bold text-sm"
                            >
                                <HiOutlineTrash className="w-5 h-5" />
                                Clear All
                            </button>
                        )}
                    </header>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-24 gap-4">
                            <div className="w-12 h-12 border-4 border-indigo-600/20 border-t-indigo-600 rounded-full animate-spin"></div>
                            <p className="text-slate-400 font-bold animate-pulse uppercase tracking-widest text-xs">Analyzing Records...</p>
                        </div>
                    ) : history.length === 0 ? (
                        <Motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-[2.5rem] p-16 text-center shadow-xl shadow-slate-200 border border-slate-100"
                        >
                            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                <HiOutlineClock className="w-10 h-10 text-slate-300" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-800 mb-2">No history yet</h2>
                            <p className="text-slate-500 max-w-sm mx-auto mb-8">Start your first career search to see recommendations here.</p>
                            <a href="/dashboard" className="inline-block px-8 py-4 bg-indigo-600 text-white font-black rounded-2xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all uppercase tracking-widest text-sm">
                                Start Journey
                            </a>
                        </Motion.div>
                    ) : (
                        <div className="space-y-6">
                            <AnimatePresence>
                                {history.map((item, index) => (
                                    <Motion.div
                                        key={item._id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        whileHover={{ scale: 1.01 }}
                                        className="bg-white rounded-3xl p-6 lg:p-8 shadow-sm border border-slate-100 flex flex-col lg:flex-row gap-6 items-start lg:items-center group transition-all hover:shadow-md"
                                    >
                                        <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex flex-col items-center justify-center text-indigo-600">
                                            <span className="text-[10px] font-black uppercase text-indigo-400 leading-none">
                                                {new Date(item.date).toLocaleDateString('en-US', { month: 'short' })}
                                            </span>
                                            <span className="text-xl font-black">
                                                {new Date(item.date).getDate()}
                                            </span>
                                        </div>

                                        <div className="flex-1">
                                            <div className="flex flex-wrap gap-2 mb-3">
                                                {item.profile?.domain?.slice(0, 2).map(d => (
                                                    <span key={d} className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded-md text-[10px] font-bold uppercase tracking-tight">{d}</span>
                                                ))}
                                                <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-md text-[10px] font-black uppercase tracking-tight">{item.profile?.education}</span>
                                            </div>
                                            <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                                                {item.selectedCareer || `${item.careers?.length || 0} Career Matches`}
                                            </h3>
                                            <div className="flex items-center gap-4 mt-1 text-slate-400 text-xs font-medium">
                                                <span className="flex items-center gap-1">
                                                    <HiOutlineClock className="w-4 h-4" />
                                                    {new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                                <span>•</span>
                                                <span>{item.colleges?.length || 0} Colleges Matched</span>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap gap-2 max-w-sm">
                                            {item.careers?.slice(0, 3).map(c => (
                                                <div key={c._id} className="px-3 py-1.5 bg-indigo-50/50 border border-indigo-100 rounded-xl text-indigo-700 text-xs font-bold">
                                                    {c.careerName}
                                                </div>
                                            ))}
                                            {item.careers?.length > 3 && (
                                                <div className="px-3 py-1.5 text-slate-400 text-xs font-bold">
                                                    +{item.careers.length - 3} more
                                                </div>
                                            )}
                                        </div>

                                        <button className="p-3 rounded-2xl bg-slate-50 text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all ml-auto">
                                            <HiOutlineChevronRight className="w-6 h-6" />
                                        </button>
                                    </Motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default History;
