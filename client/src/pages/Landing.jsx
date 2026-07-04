import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const stats = [
    { value: '50+', label: 'Career Paths' },
    { value: '35', label: 'States Covered' },
    { value: '500+', label: 'Colleges Listed' },
    { value: '10K+', label: 'Students Guided' },
];

const features = [
    { icon: '🎯', title: 'Smart Career Match', desc: 'AI-powered matching based on your domain, education, and academic scores.' },
    { icon: '🏛️', title: 'City-First Colleges', desc: 'Get colleges ranked by your city, state, and merit cutoffs — no irrelevant results.' },
    { icon: '📊', title: 'Complete Career Intel', desc: 'Salary, roles, skills, pros/cons, and future scope for every career path.' },
    { icon: '🗺️', title: 'All India Coverage', desc: 'All 35 states & UTs with real-time city-level college recommendations.' },
];

const domains = ['Technology', 'Medical', 'Law', 'Commerce', 'Design', 'Government', 'Defense', 'Finance', 'Sports', 'Hospitality', 'Media', 'Arts', 'Education', 'Entrepreneurship'];

const Landing = () => {
    const [activeFeature, setActiveFeature] = useState(0);

    const [particles] = useState(() => 
        [...Array(18)].map(() => ({
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: 2 + Math.random() * 4,
            dur: 8 + Math.random() * 12,
            delay: Math.random() * 5,
        }))
    );

    return (
        <div className="min-h-screen bg-[#020617] text-white font-poppins overflow-x-hidden">

            {/* Animated background blobs */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-15%] left-[-10%] w-[600px] h-[600px] bg-indigo-700/30 rounded-full mix-blend-screen filter blur-[120px] animate-blob" />
                <div className="absolute top-[25%] right-[-10%] w-[500px] h-[500px] bg-purple-700/25 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-2000" />
                <div className="absolute bottom-[-10%] left-[25%] w-[450px] h-[450px] bg-cyan-700/20 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-4000" />

                {/* Floating particles */}
                {particles.map((p, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-full bg-white/20"
                        style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
                        animate={{ y: [0, -60, 0], opacity: [0.1, 0.5, 0.1] }}
                        transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
                    />
                ))}
            </div>

            {/* Navbar */}
            <nav className="relative z-20 w-full px-6 py-5">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-3"
                    >
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-lg font-black">
                            🎓
                        </div>
                        <span className="text-xl font-black tracking-tight">
                            Career<span className="text-indigo-400">Craft</span>
                        </span>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-3"
                    >
                        <Link
                            to="/register"
                            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-indigo-900/50"
                        >
                            Get Started →
                        </Link>
                    </motion.div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-24 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="space-y-8"
                >
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/30 rounded-full text-indigo-300 text-sm font-bold">
                        <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></span>
                        India's Smartest Career Guidance Platform
                    </div>

                    {/* Heading */}
                    <h1 className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tight leading-none">
                        Discover Your<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">
                            Perfect Career
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
                        Get <strong className="text-white">accurate career recommendations</strong>, real college data, and complete career insights — tailored to your domain, education, and marks.
                    </p>

                    {/* CTA Button */}
                    <div className="flex items-center justify-center pt-4">
                        <Link to="/register">
                            <motion.button
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.96 }}
                                className="px-12 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-2xl font-black text-xl shadow-2xl shadow-indigo-900/60 transition-all flex items-center gap-3"
                            >
                                🚀 Begin Your Career Journey
                            </motion.button>
                        </Link>
                    </div>
                </motion.div>

                {/* Stats Row */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 max-w-4xl mx-auto"
                >
                    {stats.map((s, i) => (
                        <div key={i} className="p-5 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm text-center">
                            <div className="text-3xl font-black text-white mb-1">{s.value}</div>
                            <div className="text-xs font-bold text-white/50 uppercase tracking-widest">{s.label}</div>
                        </div>
                    ))}
                </motion.div>
            </section>

            {/* Domains Ticker */}
            <section className="relative z-10 overflow-hidden py-6 border-y border-white/5 bg-white/[0.02]">
                <motion.div
                    animate={{ x: [0, -50 * domains.length] }}
                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                    className="flex gap-4 whitespace-nowrap"
                >
                    {[...domains, ...domains].map((d, i) => (
                        <span key={i} className="inline-flex items-center gap-2 px-5 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-bold text-white/70 flex-shrink-0">
                            {d}
                        </span>
                    ))}
                </motion.div>
            </section>

            {/* Features Section */}
            <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-black mb-4">
                        Why <span className="text-indigo-400">CareerCraft</span>?
                    </h2>
                    <p className="text-white/50 text-lg max-w-xl mx-auto">
                        Not just recommendations — a complete career intelligence system.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                    {features.map((f, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            onClick={() => setActiveFeature(i)}
                            className={`p-6 rounded-3xl border cursor-pointer transition-all duration-300 ${
                                activeFeature === i
                                    ? 'bg-indigo-600 border-indigo-500 shadow-2xl shadow-indigo-900/50'
                                    : 'bg-white/5 border-white/10 hover:border-indigo-500/50 hover:bg-white/8'
                            }`}
                        >
                            <div className="text-4xl mb-4">{f.icon}</div>
                            <h3 className="font-black text-lg mb-2">{f.title}</h3>
                            <p className={`text-sm leading-relaxed ${activeFeature === i ? 'text-indigo-100' : 'text-white/50'}`}>{f.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* How it works */}
            <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-br from-indigo-900/40 to-purple-900/30 border border-indigo-500/20 rounded-[3rem] p-10 md:p-16"
                >
                    <h2 className="text-3xl md:text-4xl font-black text-center mb-16">
                        How It <span className="text-indigo-400">Works</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                        {[
                            { step: '1', title: 'Register', desc: 'Create your free account in 30 seconds', icon: '👤' },
                            { step: '2', title: 'Set Profile', desc: 'Select state, city, domain & education', icon: '📋' },
                            { step: '3', title: 'Enter Marks', desc: 'Share your academic score', icon: '📊' },
                            { step: '4', title: 'Get Results', desc: 'Careers + colleges matched instantly', icon: '🎯' },
                        ].map((s, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15 }}
                                className="text-center relative"
                            >
                                <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 shadow-xl shadow-indigo-900/50">
                                    {s.icon}
                                </div>
                                <div className="w-7 h-7 bg-white/10 rounded-full flex items-center justify-center text-xs font-black text-white/50 mx-auto mb-3">
                                    {s.step}
                                </div>
                                <h3 className="font-black text-lg mb-2">{s.title}</h3>
                                <p className="text-white/50 text-sm">{s.desc}</p>
                                {i < 3 && (
                                    <div className="hidden md:block absolute top-8 left-[calc(100%-0px)] w-full h-[2px] bg-gradient-to-r from-indigo-600/50 to-transparent -z-0"></div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* Final CTA */}
            <section className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="space-y-8"
                >
                    <h2 className="text-4xl md:text-6xl font-black leading-tight">
                        Your Future Starts<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Right Now</span>
                    </h2>
                    <p className="text-white/50 text-lg">Join thousands of students who found their perfect career path.</p>
                    <Link to="/register">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-12 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-black text-xl rounded-2xl shadow-2xl shadow-indigo-900/60 hover:shadow-indigo-900/80 transition-all"
                        >
                            🚀 Create Free Account
                        </motion.button>
                    </Link>
                </motion.div>
            </section>

            {/* Footer */}
            <footer className="relative z-10 border-t border-white/5 py-8 text-center text-white/30 text-sm font-medium">
                <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <span>© 2026 CareerCraft — India's Career Intelligence Platform</span>
                    <div className="flex items-center gap-6">
                        <Link to="/login" className="hover:text-white/60 transition-colors">Login</Link>
                        <Link to="/register" className="hover:text-white/60 transition-colors">Register</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
