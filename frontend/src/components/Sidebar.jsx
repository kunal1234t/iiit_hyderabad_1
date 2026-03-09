import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
    return (
        <aside className="w-64 border-r border-slate-200 dark:border-primary/30 bg-white dark:bg-background-dark flex flex-col fixed h-full z-20">
            <div className="p-6">
                <div className="flex items-center gap-3 mb-8">
                    <div className="rounded-full w-10 h-10 bg-primary flex items-center justify-center text-white">
                        <span className="material-symbols-outlined">account_balance</span>
                    </div>
                    <div className="flex flex-col">
                        <h1 className="text-slate-900 dark:text-white text-base font-bold leading-normal">Fintech Corp</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-xs font-medium">Admin Account</p>
                    </div>
                </div>
                <nav className="flex flex-col gap-1">
                    <NavLink
                        to="/dashboard"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                                isActive 
                                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-primary/20'
                            }`
                        }
                    >
                        <span className="material-symbols-outlined">dashboard</span>
                        <span className="text-sm font-semibold">Dashboard</span>
                    </NavLink>
                    
                    <NavLink
                        to="/cam"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                                isActive 
                                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-primary/20'
                            }`
                        }
                    >
                        <span className="material-symbols-outlined">analytics</span>
                        <span className="text-sm font-semibold">Credit Analysis</span>
                    </NavLink>
                    
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                                isActive 
                                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-primary/20'
                            }`
                        }
                    >
                        <span className="material-symbols-outlined">cloud_upload</span>
                        <span className="text-sm font-semibold">Upload</span>
                    </NavLink>

                    <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-primary/20 transition-colors">
                        <span className="material-symbols-outlined">description</span>
                        <span className="text-sm font-semibold">Reports</span>
                    </a>
                    <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-primary/20 transition-colors">
                        <span className="material-symbols-outlined">account_balance_wallet</span>
                        <span className="text-sm font-semibold">Assets</span>
                    </a>
                    
                    <div className="my-4 border-t border-slate-200 dark:border-primary/20"></div>
                    
                    <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-primary/20 transition-colors">
                        <span className="material-symbols-outlined">settings</span>
                        <span className="text-sm font-semibold">Settings</span>
                    </a>
                </nav>
            </div>
            
            <div className="mt-auto p-6 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden border border-slate-200 dark:border-slate-700">
                        <img 
                            className="w-full h-full object-cover" 
                            alt="Profile" 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDlPL9wy2IZgyWfBAVN9y-Hkgw69sIyG8dd8qH_va5KUjLR9uqNl5J5UMrj3kFi4o2sRTJIaAKvSy0XFKk-0iR-B99agtak_JegqANBeod8Sv5sETmJqlOiJlwRix7FyiLxWXFNDLCmlWXD185Od61YMKbdv58dpuimTkAUi2jyGuniNrpkEyuimLRH6HfFvHxKBLPEkuUb_B1EgxFZfTtNxJ6ZuEg3dgEfLFWt6Z2UwOG74D7_Rt26vowxH5RmfgXQUpBlazbXI62"
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate dark:text-white">Alex Rivera</p>
                        <p className="text-xs text-slate-500 truncate">Credit Analyst</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
