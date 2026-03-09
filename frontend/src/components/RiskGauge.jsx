import React from 'react';

const RiskGauge = () => {
    return (
        <div className="bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/30 p-6 rounded-xl shadow-sm">
            <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Risk Analysis</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">Composite risk score indicator</p>
            
            <div className="flex flex-col items-center justify-center pt-4">
                <div className="relative flex items-center justify-center w-40 h-40">
                    <svg className="w-full h-full transform -rotate-90">
                        <circle className="text-slate-100 dark:text-primary/10" cx="80" cy="80" fill="transparent" r="70" stroke="currentColor" strokeWidth="12"></circle>
                        <circle className="text-emerald-500" cx="80" cy="80" fill="transparent" r="70" stroke="currentColor" strokeDasharray="440" strokeDashoffset="330" strokeWidth="12"></circle>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl font-black text-slate-900 dark:text-white">Low</span>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Current Level</span>
                    </div>
                </div>

                <div className="w-full mt-8 space-y-3">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-600 dark:text-slate-400">Liquidity Risk</span>
                        <span className="font-bold text-emerald-500">Minimal</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-primary/20 h-1.5 rounded-full">
                        <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '25%' }}></div>
                    </div>
                    
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-600 dark:text-slate-400">Credit Risk</span>
                        <span className="font-bold text-amber-500">Moderate</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-primary/20 h-1.5 rounded-full">
                        <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RiskGauge;
