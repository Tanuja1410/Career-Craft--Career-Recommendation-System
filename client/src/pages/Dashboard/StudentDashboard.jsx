import { useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AuthContext from '../../context/AuthContext';
import PersonalInfo from './Steps/PersonalInfo';
import Interests from './Steps/Interests';
import AcademicDetails from './Steps/AcademicDetails';
import Review from './Steps/Review';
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
        domain: [],
        subDomain: [],
        marks: '',
        userId: user?.id || user?._id
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
    const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

    const handleChange = (input) => (e) => {
        setFormData(prev => ({ ...prev, [input]: e.target.value }));
    };

    const submitData = async () => {
        setLoading(true);
        setError('');
        try {
            const payload = {
                fullName: formData.fullName,
                education: formData.education,
                state: formData.state,
                city: formData.city,
                domain: formData.domain,
                subDomain: formData.subDomain,
                marks: parseFloat(formData.marks),
                userId: formData.userId
            };

            console.log('Submitting payload:', payload);
            const res = await api.post('/recommend/careers', payload);

            if (!res.data.success) {
                setError(res.data.message || 'Failed to get career recommendations.');
                return;
            }

            navigate('/results', {
                state: {
                    results: res.data.data,
                    profile: formData,
                    message: res.data.message
                }
            });
        } catch (err) {
            console.error('Submission error:', err);
            const msg = err.response?.data?.message || 'Could not connect to server. Please ensure the backend is running.';
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    const steps = [
        { id: 1, title: 'Personal', sub: 'Location & Level', icon: '👤' },
        { id: 2, title: 'Interests', sub: 'Your Passion', icon: '✨' },
        { id: 3, title: 'Academics', sub: 'Performance', icon: '📊' },
        { id: 4, title: 'Review', sub: 'Final Check', icon: '🎯' },
    ];

    return (
        <div className="flex min-h-screen bg-[#F8FAFC]">
            <Sidebar />

            <main className="flex-1 p-6 md:p-12 overflow-y-auto font-poppins">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
                        <div className="space-y-1">
                            <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                                Build Your <span className="text-indigo-600">Future</span>
                            </h1>
                            <p className="text-slate-500 font-medium">
                                Step {step} of 4 — {steps[step - 1].sub}
                            </p>
                        </div>

                        {/* Progress Tracker */}
                        <div className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
                            {steps.map((s) => (
                                <div key={s.id} className="flex items-center gap-1.5 px-2">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all duration-500 ${
                                        step > s.id
                                            ? 'bg-green-500 text-white shadow-lg'
                                            : step === s.id
                                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100'
                                                : 'bg-slate-100 text-slate-400'
                                    }`}>
                                        {step > s.id ? '✓' : s.icon}
                                    </div>
                                    <span className={`text-[10px] font-bold uppercase tracking-widest hidden sm:block ${
                                        step >= s.id ? 'text-indigo-600' : 'text-slate-300'
                                    }`}>{s.title}</span>
                                    {s.id !== 4 && <div className="w-4 h-[2px] bg-slate-100 hidden sm:block" />}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Error Banner */}
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl flex items-start gap-3"
                        >
                            <span className="text-lg flex-shrink-0">⚠️</span>
                            <div>
                                <p className="font-bold text-sm">Something went wrong</p>
                                <p className="text-xs mt-0.5">{error}</p>
                            </div>
                            <button onClick={() => setError('')} className="ml-auto text-red-400 hover:text-red-600">✕</button>
                        </motion.div>
                    )}

                    {/* Form Container */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white rounded-[2.5rem] shadow-2xl shadow-indigo-500/5 border border-slate-100 p-8 md:p-12 relative overflow-hidden"
                    >
                        {/* Background Decor */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-bl-[100%] opacity-40 -z-0 pointer-events-none"></div>

                        {/* Progress bar */}
                        <div className="absolute top-0 left-0 h-1 bg-indigo-600 rounded-full transition-all duration-500" style={{ width: `${(step / 4) * 100}%` }}></div>

                        <div className="relative z-10 min-h-[420px]">
                            <AnimatePresence mode='wait'>
                                {step === 1 && (
                                    <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                        <PersonalInfo values={formData} handleChange={handleChange} nextStep={nextStep} />
                                    </motion.div>
                                )}
                                {step === 2 && (
                                    <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                        <Interests values={formData} setFormData={setFormData} nextStep={nextStep} prevStep={prevStep} />
                                    </motion.div>
                                )}
                                {step === 3 && (
                                    <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                        <AcademicDetails values={formData} handleChange={handleChange} prevStep={prevStep} nextStep={nextStep} loading={loading} />
                                    </motion.div>
                                )}
                                {step === 4 && (
                                    <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                        <Review values={formData} prevStep={prevStep} submit={submitData} loading={loading} />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>

                    {/* Footer Stats */}
                    <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-6 px-4">
                        <div className="flex items-center gap-4 text-sm text-slate-500">
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-[#F8FAFC] bg-slate-200 overflow-hidden">
                                        <img src={`https://i.pravatar.cc/64?u=${i * 13}`} alt="" />
                                    </div>
                                ))}
                            </div>
                            <span>Joined by <strong className="text-slate-900">1,200+</strong> students today</span>
                        </div>
                        <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm bg-indigo-50 px-4 py-2 rounded-full border border-indigo-100/50">
                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                            Data secured & private
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default StudentDashboard;
