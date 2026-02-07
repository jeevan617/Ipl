import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Activity, Shield, Users, Trophy, BarChart2, Zap } from 'lucide-react';

const Home = () => {
    return (
        <div className="space-y-20 pb-20">
            {/* Hero Section */}
            <div className="text-center space-y-8 py-10">
                <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4 animate-fade-in">
                    🚀 New: Detailed Match Analytics Added
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 leading-tight">
                    Predict IPL Scores <br /> With AI Precision
                </h1>
                <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                    Leverage the power of Deep Learning to analyze match conditions, player stats, and historical data for accurate score predictions.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                    <Link
                        to="/signup"
                        className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-blue-500/25 flex items-center justify-center gap-2 transform hover:-translate-y-1"
                    >
                        Start Predicting Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                        to="/about"
                        className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full font-bold text-lg transition-all backdrop-blur-sm flex items-center justify-center"
                    >
                        How It Works
                    </Link>
                </div>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-white/5 py-12 bg-white/5 backdrop-blur-sm">
                <div className="text-center">
                    <div className="text-4xl font-bold text-white mb-2">95%</div>
                    <div className="text-sm text-slate-400">Accuracy Rate</div>
                </div>
                <div className="text-center">
                    <div className="text-4xl font-bold text-white mb-2">10k+</div>
                    <div className="text-sm text-slate-400">Predictions Made</div>
                </div>
                <div className="text-center">
                    <div className="text-4xl font-bold text-white mb-2">500+</div>
                    <div className="text-sm text-slate-400">Active Users</div>
                </div>
                <div className="text-center">
                    <div className="text-4xl font-bold text-white mb-2">24/7</div>
                    <div className="text-sm text-slate-400">Real-time Analysis</div>
                </div>
            </div>

            {/* Features Grid */}
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose Our Predictor?</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">Using advanced algorithms and comprehensive data analysis to give you the winning edge.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={<Activity />}
                        title="Real-time Analytics"
                        desc="Get instant predictions based on live match situations and current run rates."
                        color="blue"
                    />
                    <FeatureCard
                        icon={<Shield />}
                        title="Secure Platform"
                        desc="Your data is protected with enterprise-grade security and encryption."
                        color="purple"
                    />
                    <FeatureCard
                        icon={<Users />}
                        title="Community Insights"
                        desc="Join a growing community of cricket analysts and enthusiasts."
                        color="emerald"
                    />
                    <FeatureCard
                        icon={<Trophy />}
                        title="Tournament Coverage"
                        desc="Detailed coverage of all matches throughout the IPL season."
                        color="yellow"
                    />
                    <FeatureCard
                        icon={<BarChart2 />}
                        title="Historical Data"
                        desc="Analysis based on over 15 years of detailed IPL match statistics."
                        color="pink"
                    />
                    <FeatureCard
                        icon={<Zap />}
                        title="Fast & Accurate"
                        desc="Powered by optimized Neural Networks for lightning-fast results."
                        color="orange"
                    />
                </div>
            </div>

            {/* CTA Section */}
            <div className="container mx-auto px-4 max-w-5xl">
                <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-white/10 p-12 text-center">
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to make your first prediction?</h2>
                        <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">Join thousands of others who are already using our advanced AI to analyze matches better.</p>
                        <Link
                            to="/signup"
                            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-blue-900 bg-white hover:bg-slate-100 rounded-full transition-colors shadow-lg shadow-white/10"
                        >
                            Get Started For Free
                        </Link>
                    </div>
                    {/* Decorative Blobs */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
                </div>
            </div>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc, color }) => {
    const colorClasses = {
        blue: "bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20",
        purple: "bg-purple-500/10 text-purple-400 group-hover:bg-purple-500/20",
        emerald: "bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20",
        yellow: "bg-yellow-500/10 text-yellow-400 group-hover:bg-yellow-500/20",
        pink: "bg-pink-500/10 text-pink-400 group-hover:bg-pink-500/20",
        orange: "bg-orange-500/10 text-orange-400 group-hover:bg-orange-500/20",
    };

    return (
        <div className="group p-8 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-slate-600 hover:bg-slate-800 transition-all duration-300">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors ${colorClasses[color]}`}>
                {React.cloneElement(icon, { size: 28 })}
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
            <p className="text-slate-400 leading-relaxed">{desc}</p>
        </div>
    );
};

export default Home;
