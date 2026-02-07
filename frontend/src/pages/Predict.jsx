import React from 'react';
import IPLForm from '../components/IPLForm';

const Predict = () => {
    return (
        <div className="w-full">
            <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-white mb-2">Match Predictor</h2>
                <p className="text-slate-400">Enter match details to get AI-powered score predictions</p>
            </div>
            <IPLForm />
        </div>
    );
};

export default Predict;
