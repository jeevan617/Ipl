import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { BarChart, History, Calendar, MapPin, Target, TrendingUp, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useAuth();
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.id) {
            fetchHistory();
        } else {
            // If accessed directly without auth loading yet
            setLoading(false);
        }
    }, [user]);

    const fetchHistory = async () => {
        try {
            const res = await fetch(`http://localhost:8000/history/${user.id}`);
            const data = await res.json();
            if (data.history) {
                setHistory(data.history);
            }
        } catch (error) {
            console.error("Failed to fetch history", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="text-white text-center mt-20">Loading Dashboard...</div>;
    }

    if (!user) {
        return (
            <div className="text-center mt-20 text-white">
                <h2 className="text-2xl font-bold">Please Log In</h2>
                <Link to="/login" className="text-yellow-400 underline">Login here</Link>
            </div>
        );
    }

    const totalPredictions = history.length;
    const avgScore = totalPredictions > 0
        ? Math.round(history.reduce((acc, curr) => acc + curr.predicted_score, 0) / totalPredictions)
        : 0;

    return (
        <div className="w-full max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-white/10 pb-6">
                <div>
                    <h1 className="text-3xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500">
                        Welcome, {user.name}
                    </h1>
                    <p className="text-slate-400 mt-1">Your Prediction Analytics & History</p>
                </div>
                <Link to="/predict" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-lg font-medium transition-all shadow-lg hover:shadow-blue-500/25">
                    <Target size={18} /> New Prediction
                </Link>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-indigo-500/20 text-indigo-400 rounded-lg">
                            <History size={24} />
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm font-medium">Total Predictions</p>
                            <h3 className="text-2xl font-bold text-white">{totalPredictions}</h3>
                        </div>
                    </div>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-lg">
                            <BarChart size={24} />
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm font-medium">Avg Predicted Score</p>
                            <h3 className="text-2xl font-bold text-white">{avgScore}</h3>
                        </div>
                    </div>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-amber-500/20 text-amber-400 rounded-lg">
                            <Trophy size={24} />
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm font-medium">Recent Activity</p>
                            <h3 className="text-xl font-bold text-white">
                                {history.length > 0 ? 'Active' : 'No Activity'}
                            </h3>
                        </div>
                    </div>
                </div>
            </div>

            {/* History Table */}
            <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-xl overflow-hidden">
                <div className="p-6 border-b border-slate-700/50">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Calendar className="text-slate-400" size={20} /> Prediction History
                    </h3>
                </div>

                {history.length === 0 ? (
                    <div className="p-12 text-center text-slate-500">
                        <History size={48} className="mx-auto mb-4 opacity-20" />
                        <p>No predictions found. Start by making a prediction!</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-900/50 text-slate-400 text-sm uppercase tracking-wider">
                                    <th className="p-4 font-semibold">Date</th>
                                    <th className="p-4 font-semibold">Match</th>
                                    <th className="p-4 font-semibold">Venue</th>
                                    <th className="p-4 font-semibold text-right">Predicted Score</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-700/50 text-slate-300">
                                {history.map((item) => (
                                    <tr key={item.id} className="hover:bg-white/5 transition-colors">
                                        <td className="p-4 whitespace-nowrap text-sm">
                                            {new Date(item.created_at + 'Z').toLocaleDateString()}
                                            <span className="block text-xs text-slate-500">
                                                {new Date(item.created_at + 'Z').toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-white">{item.match_details.batting_team}</span>
                                                <span className="text-xs text-slate-500">vs {item.match_details.bowling_team}</span>
                                            </div>
                                        </td>
                                        <td className="p-4 text-sm">
                                            <div className="flex items-center gap-1.5">
                                                <MapPin size={14} className="text-slate-500" />
                                                {item.match_details.venue}
                                            </div>
                                        </td>
                                        <td className="p-4 text-right">
                                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-yellow-400/10 text-yellow-400 font-bold border border-yellow-400/20">
                                                {item.predicted_score}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
