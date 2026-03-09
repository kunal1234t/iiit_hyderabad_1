import React from 'react';

const MetricCard = ({ title, icon, value, trendIcon, trendValue, trendText, isPositive, colorName }) => {
    // Map colors
    const colorClasses = {
        blue: {
            bgDark: 'bg-blue-900/20',
            bgLight: 'bg-blue-50',
            text: 'text-blue-600',
        },
        emerald: {
            bgDark: 'bg-emerald-900/20',
            bgLight: 'bg-emerald-50',
            text: 'text-emerald-600',
        },
        amber: {
            bgDark: 'bg-amber-900/20',
            bgLight: 'bg-amber-50',
            text: 'text-amber-600',
        },
        purple: {
            bgDark: 'bg-purple-900/20',
            bgLight: 'bg-purple-50',
            text: 'text-purple-600',
        }
    };

    const color = colorClasses[colorName] || colorClasses.blue;
    const trendTextColor = isPositive ? 'text-emerald-500' : 'text-rose-500';

    return (
        <div className="bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/30 p-6 rounded-xl shadow-sm">
            <div className="flex justify-between items-start mb-4">
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{title}</p>
                <span className={`p-2 ${color.bgLight} dark:${color.bgDark} ${color.text} rounded-lg material-symbols-outlined`}>{icon}</span>
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
            <div className="flex items-center gap-1 mt-2">
                <span className={`${trendTextColor} text-xs font-bold flex items-center`}>
                    <span className="material-symbols-outlined text-xs">{trendIcon}</span> {trendValue}
                </span>
                <span className="text-slate-400 text-xs font-medium ml-1">{trendText}</span>
            </div>
        </div>
    );
};

export default MetricCard;
