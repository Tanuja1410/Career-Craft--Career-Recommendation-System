import { useState, useContext } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import AuthContext from '../../context/AuthContext';
import PersonalInfo from './Steps/PersonalInfo';
import Domain from './Steps/Domain';
import AcademicDetails from './Steps/AcademicDetails';
import api from '../../services/api';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';

const StudentDashboard = () => {
    const { user } = useContext(AuthContext);
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        fullName: user?.name || '',
        education: '',
        state: '',
        city: '',
        interests: [],
        marks: '',
        userId: user?.id || user?._id
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const handleChange = (input) => (e) => {
        setFormData({ ...formData, [input]: e.target.value });
    };

    const handleInterestToggle = (interest) => {
        const newInterests = formData.interests.includes(interest)
            ? formData.interests.filter(i => i !== interest)
            : [...formData.interests, interest];
        setFormData({ ...formData, interests: newInterests });
    };

    const submitData = async () => {
        setLoading(true);
        try {
            // Map data for the improved backend
            const payload = {
                ...formData,
                domain: formData.interests, // Backend expects 'domain' as array or string
                subDomain: formData.interests[0] || '' // Fallback
            };

            const res = await api.post('/recommend/career', payload);
            
            // Navigate to results with detailed data
            navigate('/results', { 
                state: { 
                    results: res.data.data, 
                    profile: { ...formData, fullName: formData.fullName || user?.name },
                    message: res.data.message
                } 
            });
        } catch (err) {
            console.error('Submission error:', err);
            alert(err.response?.data?.message || 'Failed to generate recommendations');
        } finally {
            setLoading(false);
        }
    };

    const variants = {
        enter: { opacity: 0, x: 20 },
        center: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -20 },
    };

    return (
        <div className="flex min-h-screen bg-[#F8FAFC]">
            <Sidebar />
            
            <main className="flex-1 p-6 md:p-12 overflow-y-auto">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <header className="mb-12 flex justify-between items-center">
                        <div>
                            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                                Future <span className="text-indigo-600">Planner</span>
                            </h1>
                            <p className="text-slate-500 font-medium">Step {step} of 3: {step === 1 ? 'Profile' : step === 2 ? 'Domain Selection' : 'Academic Performance'}</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold text-slate-900">{user?.name}</p>
                                <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Active Student</p>
                            </div>
                            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-100">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>
                        </div>
                    </header>

                    {/* Progress Bar */}
                    <div className="mb-12 relative h-3 bg-slate-200 rounded-full overflow-hidden">
                        <Motion.div
                            className="absolute top-0 left-0 h-full bg-indigo-600 shadow-[0_0_15px_rgba(79,70,229,0.5)]"
                            initial={{ width: 0 }}
                            animate={{ width: `${(step / 3) * 100}%` }}
                            transition={{ type: 'spring', stiffness: 50 }}
                        />
                    </div>

                    <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden min-h-[550px]">
                        {/* Background Decor */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-bl-full -z-0 opacity-50"></div>
                        
                        <div className="relative z-10">
                            <AnimatePresence mode='wait'>
                                {step === 1 && (
                                    <Motion.div key="step1" variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                                        <PersonalInfo
                                            values={formData}
                                            handleChange={handleChange}
                                            nextStep={nextStep}
                                        />
                                    </Motion.div>
                                )}
                                {step === 2 && (
                                    <Motion.div key="step2" variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                                        <Domain
                                            values={formData}
                                            handleToggle={handleInterestToggle}
                                            nextStep={nextStep}
                                            prevStep={prevStep}
                                        />
                                    </Motion.div>
                                )}
                                {step === 3 && (
                                    <Motion.div key="step3" variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                                        <AcademicDetails
                                            values={formData}
                                            handleChange={handleChange}
                                            prevStep={prevStep}
                                            submit={submitData}
                                            loading={loading}
                                        />
                                    </Motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default StudentDashboard;
