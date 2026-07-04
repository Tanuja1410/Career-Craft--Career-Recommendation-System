import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';

const Landing = () => {
    // Theme options: 'light', 'dark', 'gradient'
    const [theme, setTheme] = useState('gradient');

    const themeStyles = {
        light: "bg-slate-50 text-slate-900",
        dark: "bg-slate-900 text-white",
        gradient: "bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-900 text-white"
    };

    const cardStyles = {
        light: "bg-white border-slate-200 shadow-xl shadow-slate-200/50",
        dark: "bg-slate-800 border-slate-700 shadow-xl shadow-black/50",
        gradient: "bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl"
    };

    const textStyles = {
        light: "text-slate-600",
        dark: "text-slate-300",
        gradient: "text-indigo-100"
    };

    return (
        <div className={`min-h-screen relative overflow-hidden transition-colors duration-700 ${themeStyles[theme]} flex flex-col`}>
            {/* Animated Background blobs only for gradient theme */}
            {theme === 'gradient' && (
                <>
                    <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-70 animate-blob"></div>
                    <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-70 animate-blob animation-delay-2000"></div>
                    <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-70 animate-blob animation-delay-4000"></div>
                </>
            )}

            {/* Navbar / Theme Switcher */}
            <nav className="p-6 relative z-10 flex justify-end">
                <div className="flex bg-black/20 p-1.5 rounded-full backdrop-blur-md border border-white/10 shadow-inner">
                    <button onClick={() => setTheme('light')} className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${theme === 'light' ? 'bg-white text-slate-900 shadow' : 'text-white/70 hover:text-white'}`}>Light</button>
                    <button onClick={() => setTheme('dark')} className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${theme === 'dark' ? 'bg-slate-700 text-white shadow' : 'text-white/70 hover:text-white'}`}>Dark</button>
                    <button onClick={() => setTheme('gradient')} className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${theme === 'gradient' ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow' : 'text-white/70 hover:text-white'}`}>Gradient</button>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1 flex items-center justify-center relative z-10 p-6">
                <Motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, type: "spring" }}
                    className={`max-w-2xl w-full p-10 md:p-14 rounded-[3rem] border text-center ${cardStyles[theme]}`}
                >
                    <Motion.div 
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="mb-8"
                    >
                        <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tight">
                            Career<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Craft</span>
                        </h1>
                        <p className={`text-xl md:text-2xl font-medium ${textStyles[theme]}`}>
                            Craft Your Future with Smart Career Guidance
                        </p>
                    </Motion.div>

                    <div className="space-y-4 max-w-sm mx-auto mt-10">
                        <Link to="/register">
                            <Motion.button 
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full py-4 mb-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-500/30 transition-all block text-center"
                            >
                                Register
                            </Motion.button>
                        </Link>

                        <Link to="/login">
                            <Motion.button 
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`w-full py-4 rounded-2xl font-bold text-lg transition-all border-2 block text-center ${theme === 'light' ? 'bg-slate-100 border-slate-200 text-slate-800 hover:bg-slate-200' : 'bg-white/5 border-white/10 hover:bg-white/10 text-white'}`}
                            >
                                Login
                            </Motion.button>
                        </Link>
                        
                        <div className="mt-8 block">
                            <Link to="/login" className={`text-sm font-bold hover:underline ${theme === 'light' ? 'text-indigo-600' : 'text-cyan-400'}`}>
                                Already Registered? Sign In
                            </Link>
                        </div>
                    </div>
                </Motion.div>
            </main>
        </div>
    );
};

export default Landing;
