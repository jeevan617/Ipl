import React from 'react';
import { Code, Database, Brain, Globe, Server, Cpu } from 'lucide-react';

const About = () => {
    return (
        <div className="max-w-6xl mx-auto space-y-16 pb-12">
            {/* Header */}
            <div className="text-center space-y-6">
                <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-red-400">
                    Revolutionizing Cricket Analytics
                </h1>
                <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                    A deep dive into the technology and methodology behind the world's most advanced IPL score prediction engine.
                </p>
            </div>

            {/* Mission Statement */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-white">Our Mission</h2>
                        <p className="text-slate-300 leading-relaxed text-lg">
                            The IPL Score Prediction project aims to bridge the gap between traditional cricket commentary and data-driven analysis. We utilize state-of-the-art Deep Learning techniques, specifically Artificial Neural Networks (ANN), to process vast amounts of historical match data and uncover patterns invisible to the human eye.
                        </p>
                        <p className="text-slate-300 leading-relaxed text-lg">
                            Our goal is to provide fans, analysts, and teams with accurate, real-time insights that enhance the understanding and enjoyment of the game.
                        </p>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-3xl opacity-20" />
                        <div className="relative bg-slate-800 p-8 rounded-2xl border border-white/10">
                            <h3 className="text-xl font-bold text-white mb-4">Key Objectives</h3>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <div className="p-1 bg-green-500/20 rounded-full mt-1"><div className="w-2 h-2 bg-green-400 rounded-full" /></div>
                                    <span className="text-slate-300">Achieve &gt;90% prediction accuracy for first innings scores.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="p-1 bg-green-500/20 rounded-full mt-1"><div className="w-2 h-2 bg-green-400 rounded-full" /></div>
                                    <span className="text-slate-300">Process real-time match variables including run rate and wickets.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="p-1 bg-green-500/20 rounded-full mt-1"><div className="w-2 h-2 bg-green-400 rounded-full" /></div>
                                    <span className="text-slate-300">Provide an accessible, user-friendly interface for all cricket fans.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* How It Works */}
            <div className="space-y-12">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">How The Model Works</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">Our prediction engine uses a multi-layered approach to analyze data.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <ProcessCard
                        number="01"
                        title="Data Collection"
                        desc="We aggregate data from over 15 seasons of IPL matches, including ball-by-ball commentary, venue details, and player records."
                    />
                    <ProcessCard
                        number="02"
                        title="Feature Engineering"
                        desc="Raw data is transformed into meaningful features like current run rate, wickets lost, and venue historical averages."
                    />
                    <ProcessCard
                        number="03"
                        title="Neural Processing"
                        desc="Our trained ANN processes these inputs through multiple hidden layers to generate a precise score prediction."
                    />
                </div>
            </div>

            {/* Tech Stack */}
            <div className="pt-8">
                <h2 className="text-3xl font-bold text-white mb-8 text-center">Built With Modern Tech</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    <TechCard icon={<Globe />} name="React & Vite" desc="High-performance Frontend" color="text-cyan-400" />
                    <TechCard icon={<Code />} name="Tailwind CSS" desc="Modern Responsive Design" color="text-teal-400" />
                    <TechCard icon={<Server />} name="Python Flask" desc="Robust Backend API" color="text-yellow-400" />
                    <TechCard icon={<Database />} name="SQLite" desc="Secure Data Storage" color="text-blue-400" />
                    <TechCard icon={<Brain />} name="TensorFlow" desc="Deep Learning Framework" color="text-orange-400" />
                    <TechCard icon={<Cpu />} name="Neural Networks" desc="Advanced AI Model" color="text-purple-400" />
                </div>
            </div>
        </div>
    );
};

const ProcessCard = ({ number, title, desc }) => (
    <div className="relative p-8 rounded-2xl bg-white/5 border border-white/10 overflow-hidden group hover:bg-white/10 transition-colors">
        <div className="absolute -right-4 -top-4 text-9xl font-bold text-white/5 group-hover:text-white/10 transition-colors select-none">
            {number}
        </div>
        <div className="relative z-10">
            <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
            <p className="text-slate-400 leading-relaxed">{desc}</p>
        </div>
    </div>
);

const TechCard = ({ icon, name, desc, color }) => (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-slate-500 transition-colors">
        <div className={`p-3 rounded-lg bg-slate-900 ${color}`}>
            {React.cloneElement(icon, { size: 24 })}
        </div>
        <div>
            <div className="font-bold text-white">{name}</div>
            <div className="text-xs text-slate-400">{desc}</div>
        </div>
    </div>
);

export default About;
