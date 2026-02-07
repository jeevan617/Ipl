import React from 'react';
import { Github, Twitter, Linkedin, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="mt-20 border-t border-white/10 bg-slate-900/50 backdrop-blur-md">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1 space-y-4">
                        <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500">
                            IPL Predictor
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Advanced AI-powered cricket score prediction platform using Neural Networks.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-white font-semibold">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><Link to="/" className="hover:text-yellow-400 transition-colors">Home</Link></li>
                            <li><Link to="/about" className="hover:text-yellow-400 transition-colors">About Us</Link></li>
                            <li><Link to="/signup" className="hover:text-yellow-400 transition-colors">Get Started</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div className="space-y-4">
                        <h4 className="text-white font-semibold">Legal</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-yellow-400 transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-yellow-400 transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div className="space-y-4">
                        <h4 className="text-white font-semibold">Connect</h4>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-slate-700 hover:text-white transition-colors text-slate-400">
                                <Github size={20} />
                            </a>
                            <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-slate-700 hover:text-blue-400 transition-colors text-slate-400">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-slate-700 hover:text-blue-600 transition-colors text-slate-400">
                                <Linkedin size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
                    <p>&copy; 2024 IPL Predictor. All rights reserved.</p>
                    <div className="flex items-center gap-2">
                        <span>Made with</span>
                        <Heart size={16} className="text-red-500 fill-red-500 animate-pulse" />
                        <span>for Cricket Fans</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
