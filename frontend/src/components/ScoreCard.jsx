import React, { useEffect, useState } from 'react';
import { Target, TrendingUp } from 'lucide-react';

const ScoreCard = ({ score }) => {
    const [displayScore, setDisplayScore] = useState(0);

    useEffect(() => {
        let start = 0;
        const end = score;
        const duration = 1000;
        const incrementTime = duration / end;

        const timer = setInterval(() => {
            start += 1;
            setDisplayScore(prev => {
                if (prev + 1 >= end) {
                    clearInterval(timer);
                    return end;
                }
                return prev + 1;
            });
        }, 10); // Simple fast counter

        if (score === 0) setDisplayScore(0);

        return () => clearInterval(timer);
    }, [score]);

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="bg-gradient-to-r from-blue-900/50 to-slate-900/50 border border-blue-500/30 rounded-2xl p-6 text-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-blue-500/10 blur-3xl group-hover:bg-blue-500/20 transition-all duration-700"></div>

                <h3 className="text-slate-400 uppercase tracking-widest text-xs font-bold mb-2 relative z-10">Predicted Final Score</h3>

                <div className="flex items-center justify-center gap-4 relative z-10">
                    <div className="text-6xl md:text-7xl font-black text-white drop-shadow-2xl">
                        {score}
                    </div>
                </div>

                <div className="mt-4 flex justify-center gap-6 relative z-10">
                    <div className="flex items-center gap-2 text-green-400 text-sm">
                        <Target size={16} />
                        <span>High Confidence</span>
                    </div>
                    <div className="flex items-center gap-2 text-yellow-400 text-sm">
                        <TrendingUp size={16} />
                        <span>~ {(score / 20).toFixed(1)} Runs/Over</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ScoreCard;
