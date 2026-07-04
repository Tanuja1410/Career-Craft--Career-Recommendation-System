import { Link, useLocation } from 'react-router-dom';
import { 
    HiOutlineUserCircle, 
    HiOutlineBriefcase, 
    HiOutlineAcademicCap, 
    HiOutlineLogout,
    HiOutlineChartBar,
    HiOutlineTrendingUp,
    HiOutlineClock
} from 'react-icons/hi';
import { motion as Motion } from 'framer-motion';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';

const Sidebar = () => {
    const location = useLocation();
    const { logout, user } = useContext(AuthContext);

    const navItems = [
        { path: '/dashboard', label: 'Dashboard', icon: <HiOutlineChartBar className="w-6 h-6" /> },
        { path: '/results', label: 'Career Recommendation', icon: <HiOutlineBriefcase className="w-6 h-6" /> },
        { path: '/analytics', label: 'Analytics', icon: <HiOutlineTrendingUp className="w-6 h-6" /> },
        { path: '/history', label: 'My History', icon: <HiOutlineClock className="w-6 h-6" /> },
        { path: '/profile', label: 'My Profile', icon: <HiOutlineUserCircle className="w-6 h-6" /> }
    ];

    return (
        <aside className="w-72 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0 font-poppins">
            {/* Header / Logo */}
            <div className="p-8 pb-12">
                <Link to="/" className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                    </div>
                    <span className="text-2xl font-black tracking-tighter text-slate-900">Career<span className="text-indigo-600">Craft</span></span>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 space-y-2">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link 
                            key={item.path} 
                            to={item.disabled ? '#' : item.path}
                            className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 relative group ${
                                isActive 
                                    ? 'bg-indigo-50 text-indigo-700 font-bold' 
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                            } ${item.disabled ? 'opacity-40 cursor-not-allowed grayscale' : ''}`}
                        >
                            {isActive && (
                                <Motion.div 
                                    layoutId="sidebar-active"
                                    className="absolute left-0 w-1.5 h-8 bg-indigo-600 rounded-r-full"
                                />
                            )}
                            <span className={`${isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-indigo-500'} transition-colors`}>
                                {item.icon}
                            </span>
                            <span className="text-sm tracking-wide">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* User Profile Section */}
            <div className="p-4 mt-auto">
                <div className="bg-slate-50 rounded-[2rem] p-6 border border-slate-100">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-100 ring-4 ring-white">
                            {user?.name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <div className="overflow-hidden">
                            <h4 className="text-sm font-bold text-slate-900 truncate">{user?.name || 'Explorer'}</h4>
                            <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Premium Student</p>
                        </div>
                    </div>

                    <button 
                        onClick={logout}
                        className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-red-600 hover:border-red-100 hover:bg-red-50 transition-all font-bold text-sm shadow-sm"
                    >
                        <HiOutlineLogout className="w-5 h-5" />
                        Sign Out
                    </button>
                </div>
            </div>
            
            {/* Version Flag */}
            <div className="px-8 pb-8 pt-4">
                <p className="text-[10px] text-slate-400 font-medium tracking-widest uppercase text-center">Version 2.0.4 • Professional</p>
            </div>
        </aside>
    );
};

export default Sidebar;
