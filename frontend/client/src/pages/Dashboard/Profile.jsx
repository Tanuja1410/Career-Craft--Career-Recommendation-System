import { useState, useContext, useEffect } from 'react';
import { motion as Motion } from 'framer-motion';
import Sidebar from '../../components/Sidebar';
import AuthContext from '../../context/AuthContext';
import api from '../../services/api';
import { HiOutlineUser, HiOutlineMail, HiOutlineAcademicCap, HiOutlineLocationMarker, HiOutlineStar } from 'react-icons/hi';

const InfoCard = ({ icon, label, value }) => (
    <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-6">
        <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
            {icon}
        </div>
        <div>
            <p className="text-[10px] uppercase font-black tracking-widest text-slate-400 mb-1">{label}</p>
            <p className="text-lg font-bold text-slate-900">{value || 'Not Set'}</p>
        </div>
    </div>
);

const Profile = () => {
    const { user } = useContext(AuthContext);
    const [studentData, setStudentData] = useState(null);

    useEffect(() => {
        const fetchStudentProfile = async () => {
            try {
                // Fetch student profile linked to this user
                const res = await api.get('/api/recommend/history'); // We use history to get the latest student profile record
                if (res.data.data && res.data.data.length > 0) {
                    setStudentData(res.data.data[0].profile); // Get profile from latest history entry
                }
            } catch (err) {
                console.error('Error fetching student profile', err);
            }
        };

        fetchStudentProfile();
    }, []);

    return (
        <div className="flex bg-slate-50 min-h-screen font-poppins">
            <Sidebar />
            <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
                <div className="max-w-4xl mx-auto">
                    <header className="mb-12">
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">My <span className="text-indigo-600">Account</span></h1>
                        <p className="text-slate-500 font-medium">Manage your professional identity and preferences.</p>
                    </header>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Profile Summary Sidebar */}
                        <div className="lg:col-span-1 space-y-6">
                            <Motion.div 
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-indigo-600 rounded-[3rem] p-10 text-center text-white shadow-2xl shadow-indigo-200"
                            >
                                <div className="w-24 h-24 rounded-[2rem] bg-white/20 backdrop-blur-md flex items-center justify-center text-4xl font-black mx-auto mb-6 border border-white/30 shadow-inner">
                                    {user?.name?.charAt(0).toUpperCase()}
                                </div>
                                <h2 className="text-2xl font-black tracking-tight mb-1">{user?.name}</h2>
                                <p className="text-indigo-100 text-sm font-medium opacity-80">{user?.email}</p>
                                
                                <div className="mt-8 flex justify-center gap-4">
                                    <div className="px-4 py-2 bg-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/10">
                                        Premium
                                    </div>
                                    <div className="px-4 py-2 bg-indigo-500 rounded-xl text-[10px] font-black uppercase tracking-widest">
                                        Student
                                    </div>
                                </div>
                            </Motion.div>

                            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6 border-b border-slate-100 pb-4">Activity</h3>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-500 font-medium">Status</span>
                                        <span className="text-green-500 font-bold">Active</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-500 font-medium">Member Since</span>
                                        <span className="text-slate-800 font-bold">April 2026</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Detailed Info */}
                        <div className="lg:col-span-2 space-y-6">
                            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest px-2">Academic Profile</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <InfoCard 
                                    icon={<HiOutlineAcademicCap className="w-7 h-7" />} 
                                    label="Education Level" 
                                    value={studentData?.education} 
                                />
                                <InfoCard 
                                    icon={<HiOutlineStar className="w-7 h-7" />} 
                                    label="Last Academic Score" 
                                    value={studentData?.marks ? `${studentData.marks}%` : null} 
                                />
                                <InfoCard 
                                    icon={<HiOutlineLocationMarker className="w-7 h-7" />} 
                                    label="Home State" 
                                    value={studentData?.state} 
                                />
                                <InfoCard 
                                    icon={<HiOutlineLocationMarker className="w-7 h-7" />} 
                                    label="Base City" 
                                    value={studentData?.city} 
                                />
                            </div>

                            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
                                <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Current Interests</h3>
                                {studentData?.domain && studentData.domain.length > 0 ? (
                                    <div className="flex flex-wrap gap-3">
                                        {studentData.domain.map(d => (
                                            <span key={d} className="px-6 py-3 bg-slate-50 text-slate-700 rounded-2xl text-sm font-bold border border-slate-100">
                                                {d}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-slate-400 text-sm italic">No interests selected yet.</p>
                                )}
                            </div>

                            <Motion.button 
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full py-5 bg-slate-900 text-white font-black rounded-2xl shadow-xl hover:bg-slate-800 transition-all uppercase tracking-widest text-sm"
                            >
                                Edit Profile Settings
                            </Motion.button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Profile;
