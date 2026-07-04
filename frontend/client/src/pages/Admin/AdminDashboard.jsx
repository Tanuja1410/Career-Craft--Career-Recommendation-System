import { useState, useEffect } from 'react';
import api from '../../services/api';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ students: 0, careers: 0, colleges: 0 });
    const [activeTab, setActiveTab] = useState('overview');
    const [careerForm, setCareerForm] = useState({
        careerName: '', interestCategory: '', educationRequired: '', minimumMarks: '', description: '', salary: '', growthTrend: ''
    });
    const [collegeForm, setCollegeForm] = useState({
        collegeName: '', state: '', city: '', coursesOffered: '', lastCutoff: '', fees: '', website: ''
    });

    useEffect(() => {
        const loadStats = async () => {
            try {
                const res = await api.get('/admin/stats');
                setStats(res.data.data);
            } catch (error) {
                console.error(error);
            }
        };
        loadStats();
    }, []);

    const handleCareerSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/career', careerForm);
            alert('Career Added Successfully');
            api.get('/admin/stats').then(res => setStats(res.data.data)).catch(console.error);
            setCareerForm({ careerName: '', interestCategory: '', educationRequired: '', minimumMarks: '', description: '', salary: '', growthTrend: '' });
        } catch (error) {
            console.error(error);
            alert('Failed to add career');
        }
    };

    const handleCollegeSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/college', {
                ...collegeForm,
                coursesOffered: collegeForm.coursesOffered.split(',').map(c => c.trim())
            });
            alert('College Added Successfully');
            api.get('/admin/stats').then(res => setStats(res.data.data)).catch(console.error);
            setCollegeForm({ collegeName: '', state: '', city: '', coursesOffered: '', lastCutoff: '', fees: '', website: '' });
        } catch (error) {
            console.error(error);
            alert('Failed to add college');
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-6xl mx-auto">
                <header className="mb-8 flex justify-between items-center">
                    <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
                    <div className="bg-white px-4 py-2 rounded-lg shadow text-sm">
                        <span className="font-semibold text-indigo-600">Admin Mode</span>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-gray-500 text-sm uppercase font-semibold">Total Students</h3>
                        <p className="text-3xl font-bold text-indigo-600 mt-2">{stats.students}</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-gray-500 text-sm uppercase font-semibold">Active Careers</h3>
                        <p className="text-3xl font-bold text-cyan-600 mt-2">{stats.careers}</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-gray-500 text-sm uppercase font-semibold">Registered Colleges</h3>
                        <p className="text-3xl font-bold text-purple-600 mt-2">{stats.colleges}</p>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="border-b border-gray-200 flex">
                        {['overview', 'add-career', 'add-college'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-6 py-4 text-sm font-medium capitalize ${activeTab === tab ? 'bg-gray-50 text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                {tab.replace('-', ' ')}
                            </button>
                        ))}
                    </div>

                    <div className="p-8">
                        {activeTab === 'overview' && (
                            <div className="text-center py-12 text-gray-500">
                                <p>Select an action tab to manage the database.</p>
                            </div>
                        )}

                        {activeTab === 'add-career' && (
                            <form onSubmit={handleCareerSubmit} className="max-w-2xl mx-auto space-y-4">
                                <h2 className="text-xl font-bold mb-4">Add New Career Path</h2>
                                <div className="grid grid-cols-2 gap-4">
                                    <input placeholder="Career Name" className="input-field" value={careerForm.careerName} onChange={e => setCareerForm({ ...careerForm, careerName: e.target.value })} required />
                                    <input placeholder="Interest Category" className="input-field" value={careerForm.interestCategory} onChange={e => setCareerForm({ ...careerForm, interestCategory: e.target.value })} required />
                                    <input placeholder="Education Reqd (e.g. 12th Science)" className="input-field" value={careerForm.educationRequired} onChange={e => setCareerForm({ ...careerForm, educationRequired: e.target.value })} required />
                                    <input placeholder="Min Marks %" type="number" className="input-field" value={careerForm.minimumMarks} onChange={e => setCareerForm({ ...careerForm, minimumMarks: e.target.value })} />
                                    <input placeholder="Salary" className="input-field" value={careerForm.salary} onChange={e => setCareerForm({ ...careerForm, salary: e.target.value })} />
                                    <input placeholder="Growth Trend" className="input-field" value={careerForm.growthTrend} onChange={e => setCareerForm({ ...careerForm, growthTrend: e.target.value })} />
                                </div>
                                <textarea placeholder="Description" className="input-field w-full h-24" value={careerForm.description} onChange={e => setCareerForm({ ...careerForm, description: e.target.value })} />
                                <button type="submit" className="btn-primary w-full">Add Career</button>
                            </form>
                        )}

                        {activeTab === 'add-college' && (
                            <form onSubmit={handleCollegeSubmit} className="max-w-2xl mx-auto space-y-4">
                                <h2 className="text-xl font-bold mb-4">Add New College</h2>
                                <div className="grid grid-cols-2 gap-4">
                                    <input placeholder="College Name" className="input-field" value={collegeForm.collegeName} onChange={e => setCollegeForm({ ...collegeForm, collegeName: e.target.value })} required />
                                    <input placeholder="State" className="input-field" value={collegeForm.state} onChange={e => setCollegeForm({ ...collegeForm, state: e.target.value })} required />
                                    <input placeholder="City" className="input-field" value={collegeForm.city} onChange={e => setCollegeForm({ ...collegeForm, city: e.target.value })} required />
                                    <input placeholder="Courses Offered (comma sep)" className="input-field" value={collegeForm.coursesOffered} onChange={e => setCollegeForm({ ...collegeForm, coursesOffered: e.target.value })} required />
                                    <input placeholder="Last Cutoff %" type="number" className="input-field" value={collegeForm.lastCutoff} onChange={e => setCollegeForm({ ...collegeForm, lastCutoff: e.target.value })} />
                                    <input placeholder="Fees" className="input-field" value={collegeForm.fees} onChange={e => setCollegeForm({ ...collegeForm, fees: e.target.value })} />
                                    <input placeholder="Website" className="input-field" value={collegeForm.website} onChange={e => setCollegeForm({ ...collegeForm, website: e.target.value })} />
                                </div>
                                <button type="submit" className="btn-primary w-full">Add College</button>
                            </form>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
                .input-field {
                    @apply w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none;
                }
                .btn-primary {
                    @apply py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors;
                }
            `}</style>
        </div>
    );
};

export default AdminDashboard;
