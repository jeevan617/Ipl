import React from 'react';
import ChatBot from './ChatBot';
import Footer from './Footer';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white font-sans relative flex flex-col">
            <div className="container mx-auto px-4 py-8 flex-grow">
                {children}
            </div>
            <Footer />
            <ChatBot />
        </div>
    );
};

export default Layout;
