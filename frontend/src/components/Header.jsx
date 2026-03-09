import React from 'react';

const Header = ({ title, icon }) => {
    return (
        <header className="h-16 border-b border-slate-200 dark:border-primary/30 flex items-center justify-between px-8 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-10">
            <div className="flex items-center gap-2">
                {icon && <span className="text-primary material-symbols-outlined">{icon}</span>}
                <h2 className="text-slate-900 dark:text-white text-lg font-bold">{title}</h2>
            </div>
            
            <div className="flex items-center gap-6">
                <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined text-sm">search</span>
                    <input 
                        type="text" 
                        className="bg-slate-100 dark:bg-primary/20 border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary w-64 text-slate-900 dark:text-white" 
                        placeholder="Search..." 
                    />
                </div>
                
                <div className="flex items-center gap-3">
                    <button className="relative p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-primary/20 rounded-lg">
                        <span className="material-symbols-outlined">notifications</span>
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-background-dark"></span>
                    </button>
                    <button className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-primary/20 rounded-lg">
                        <span className="material-symbols-outlined">account_circle</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
