import React, { useState } from 'react';
import { TEAMS, VENUES } from '../data/constants';
import { ArrowRight, Loader2, AlertCircle, LayoutDashboard } from 'lucide-react';
import { cn } from '../lib/utils';
import ScoreCard from './ScoreCard';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const IPLForm = () => {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        batting_team: '',
        bowling_team: '',
        venue: '',
        overs: '',
        runs: '',
        wickets: '',
        runs_last_5: '',
        wickets_last_5: ''
    });

    const [loading, setLoading] = useState(false);
    const [prediction, setPrediction] = useState(null);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setPrediction(null);
        setError('');

        if (formData.batting_team === formData.bowling_team) {
            setError("Batting and Bowling teams cannot be the same!");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch('http://localhost:8000/predict', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ ...formData, user_id: user?.id }),
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();

            if (data.error) {
                throw new Error(data.error);
            }

            setPrediction(data.prediction);
        } catch (err) {
            console.error(err);
            setError("Failed to get prediction. Ensure backend is running.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Batting Team */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Batting Team</label>
                        <select
                            name="batting_team"
                            value={formData.batting_team}
                            onChange={handleChange}
                            required
                            className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-yellow-500 focus:outline-none transition-all"
                        >
                            <option value="" disabled>Select Team</option>
                            {TEAMS.map(team => (
                                <option key={team} value={team}>{team}</option>
                            ))}
                        </select>
                    </div>

                    {/* Bowling Team */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Bowling Team</label>
                        <select
                            name="bowling_team"
                            value={formData.bowling_team}
                            onChange={handleChange}
                            required
                            className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-yellow-500 focus:outline-none transition-all"
                        >
                            <option value="" disabled>Select Team</option>
                            {TEAMS.map(team => (
                                <option key={team} value={team} disabled={team === formData.batting_team}>
                                    {team}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Venue */}
                    <div className="md:col-span-2 space-y-2">
                        <label className="text-sm font-medium text-slate-300">Venue</label>
                        <select
                            name="venue"
                            value={formData.venue}
                            onChange={handleChange}
                            required
                            className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-yellow-500 focus:outline-none transition-all"
                        >
                            <option value="" disabled>Select Venue</option>
                            {VENUES.map(venue => (
                                <option key={venue} value={venue}>{venue}</option>
                            ))}
                        </select>
                    </div>

                    {/* Stats Row 1 */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Overs Completed</label>
                        <input
                            type="number"
                            name="overs"
                            step="0.1"
                            min="0"
                            max="20"
                            value={formData.overs}
                            onChange={handleChange}
                            required
                            placeholder="e.g. 5.3"
                            className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-yellow-500 focus:outline-none"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Current Runs</label>
                        <input
                            type="number"
                            name="runs"
                            min="0"
                            value={formData.runs}
                            onChange={handleChange}
                            required
                            placeholder="e.g. 45"
                            className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-yellow-500 focus:outline-none"
                        />
                    </div>

                    {/* Stats Row 2 */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Wickets Lost</label>
                        <input
                            type="number"
                            name="wickets"
                            min="0"
                            max="10"
                            value={formData.wickets}
                            onChange={handleChange}
                            required
                            placeholder="e.g. 2"
                            className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-yellow-500 focus:outline-none"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Runs (Last 5 Overs)</label>
                        <input
                            type="number"
                            name="runs_last_5"
                            min="0"
                            value={formData.runs_last_5}
                            onChange={handleChange}
                            required
                            placeholder="e.g. 30"
                            className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-yellow-500 focus:outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Wickets (Last 5 Overs)</label>
                        <input
                            type="number"
                            name="wickets_last_5"
                            min="0"
                            max="10"
                            value={formData.wickets_last_5}
                            onChange={handleChange}
                            required
                            placeholder="e.g. 1"
                            className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-yellow-500 focus:outline-none"
                        />
                    </div>
                </div>

                {error && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg flex items-center gap-2 text-sm">
                        <AlertCircle size={16} />
                        {error}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-400 hover:to-orange-500 text-white font-bold py-4 rounded-xl shadow-lg transform transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {loading ? (
                        <>
                            <Loader2 className="animate-spin" /> Predicting...
                        </>
                    ) : (
                        <>
                            Predict Score <ArrowRight size={20} />
                        </>
                    )}
                </button>
            </form>

            {/* Result Section */}
            {prediction !== null && (
                <div className="mt-8 space-y-6">
                    <ScoreCard score={prediction} />

                    <div className="flex justify-center">
                        <Link
                            to="/dashboard"
                            className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-6 py-3 rounded-xl border border-slate-700 transition-all font-medium"
                        >
                            <LayoutDashboard size={20} /> View Prediction History
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
};

export default IPLForm;
