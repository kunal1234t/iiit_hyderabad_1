import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import MetricCard from '../components/MetricCard';
import RiskGauge from '../components/RiskGauge';
import { analyzeReport } from '../api/api';

const Dashboard = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [analysisData, setAnalysisData] = useState(null);

    useEffect(() => {
        const fetchAnalysis = async () => {
            const reportPath = localStorage.getItem("reportPath");
            if (!reportPath) {
                navigate("/");
                return;
            }

            try {
                const res = await analyzeReport(reportPath);
                if (res.data) {
                    setAnalysisData(res.data);
                    localStorage.setItem("analysis", JSON.stringify(res.data));
                }
            } catch (err) {
                console.error("Analysis error:", err);
                setError("Backend connection failed. Please ensure the API server is running.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchAnalysis();
    }, [navigate]);

    return (
        <div className="flex min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100">
            <Sidebar />
            
            <main className="flex-1 ml-64 min-h-screen">
                <Header title="Financial Analysis" icon="show_chart" />
                
                <div className="p-8 space-y-8">
                    {/* Title Section */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex flex-col gap-1">
                            <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Financial Analysis Summary</h3>
                            <p className="text-slate-500 dark:text-slate-400">Comprehensive real-time financial performance and risk metrics.</p>
                        </div>
                        <button 
                            onClick={() => navigate("/cam")}
                            disabled={isLoading || error}
                            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold shadow-lg transition-all ${isLoading || error ? 'bg-slate-300 dark:bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20'}`}
                        >
                            <span className="material-symbols-outlined">summarize</span>
                            Generate CAM Report
                        </button>
                    </div>

                    {error && (
                        <div className="p-4 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg border border-red-200 dark:border-red-800 flex items-center gap-3">
                            <span className="material-symbols-outlined">error</span>
                            <span className="font-medium">{error}</span>
                        </div>
                    )}

                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/30 rounded-xl">
                            <span className="material-symbols-outlined animate-spin text-4xl text-primary mb-4">progress_activity</span>
                            <h4 className="text-xl font-bold dark:text-white">Analyzing Financials...</h4>
                            <p className="text-slate-500 mt-2">Our AI agents are ripping through the document.</p>
                        </div>
                    ) : (
                        <>
                            {/* AI Insights Section */}
                            {analysisData && (
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                                    <div className="bg-primary/5 dark:bg-primary/10 border border-primary/20 dark:border-primary/30 rounded-xl p-6">
                                        <div className="flex items-center gap-2 mb-4 text-primary">
                                            <span className="material-symbols-outlined">auto_awesome</span>
                                            <h4 className="font-bold text-lg">AI Financial Summary</h4>
                                        </div>
                                        <p className="text-sm leading-relaxed whitespace-pre-wrap dark:text-slate-300">
                                            {analysisData.financial_summary || "No summary available."}
                                        </p>
                                    </div>
                                    <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 rounded-xl p-6">
                                        <div className="flex items-center gap-2 mb-4 text-amber-600 dark:text-amber-500">
                                            <span className="material-symbols-outlined">warning</span>
                                            <h4 className="font-bold text-lg">AI Risk Analysis</h4>
                                        </div>
                                        <p className="text-sm leading-relaxed whitespace-pre-wrap dark:text-slate-300">
                                            {analysisData.risk_analysis || "No risk analysis available."}
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* Top Row: Metric Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <MetricCard 
                                    title="Total Assets" 
                                    icon="account_balance" 
                                    value="$4.2M" 
                                    trendIcon="arrow_upward" 
                                    trendValue="12.5%" 
                                    trendText="vs last month" 
                                    isPositive={true} 
                                    colorName="blue" 
                                />
                                <MetricCard 
                                    title="Net Profit" 
                                    icon="payments" 
                                    value="$840K" 
                                    trendIcon="arrow_downward" 
                                    trendValue="2.3%" 
                                    trendText="vs target" 
                                    isPositive={false} 
                                    colorName="emerald" 
                                />
                                <MetricCard 
                                    title="Debt-to-Equity" 
                                    icon="balance" 
                                    value="0.42" 
                                    trendIcon="arrow_downward" 
                                    trendValue="5.0%" 
                                    trendText="improved" 
                                    isPositive={true} 
                                    colorName="amber" 
                                />
                                <MetricCard 
                                    title="Cash Flow" 
                                    icon="trending_up" 
                                    value="$1.2M" 
                                    trendIcon="arrow_upward" 
                                    trendValue="8.1%" 
                                    trendText="operating" 
                                    isPositive={true} 
                                    colorName="purple" 
                                />
                            </div>
                            
                            {/* Middle Row: Charts and Risk */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                {/* Financial Summary Bar Chart Card */}
                                <div className="lg:col-span-2 bg-white dark:bg-background-dark border border-slate-200 dark:border-primary/30 p-6 rounded-xl shadow-sm">
                                    <div className="flex items-center justify-between mb-8">
                                        <div>
                                            <h4 className="text-lg font-bold text-slate-900 dark:text-white">Historical Performance</h4>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">Revenue trajectory</p>
                                        </div>
                                    </div>
                                    
                                    <div className="flex flex-col gap-6">
                                        <div className="flex items-end justify-between h-48 px-4 relative">
                                            {/* Y-axis Guides */}
                                            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20 border-b border-slate-300 dark:border-slate-700">
                                                <div className="border-t border-slate-300 dark:border-slate-700 w-full"></div>
                                                <div className="border-t border-slate-300 dark:border-slate-700 w-full"></div>
                                                <div className="border-t border-slate-300 dark:border-slate-700 w-full"></div>
                                            </div>
                                            
                                            {/* Bars */}
                                            <div className="flex flex-col items-center w-full gap-2 group z-10">
                                                <div className="bg-primary/40 dark:bg-primary/30 hover:bg-primary w-full rounded-t-lg transition-all duration-300" style={{ height: '60%' }}></div>
                                                <span className="text-xs font-bold text-slate-400">Jan</span>
                                            </div>
                                            <div className="flex flex-col items-center w-full gap-2 group z-10">
                                                <div className="bg-primary/40 dark:bg-primary/30 hover:bg-primary w-full rounded-t-lg transition-all duration-300" style={{ height: '75%' }}></div>
                                                <span className="text-xs font-bold text-slate-400">Feb</span>
                                            </div>
                                            <div className="flex flex-col items-center w-full gap-2 group z-10">
                                                <div className="bg-primary w-full rounded-t-lg transition-all duration-300" style={{ height: '45%' }}></div>
                                                <span className="text-xs font-bold text-slate-400">Mar</span>
                                            </div>
                                            <div className="flex flex-col items-center w-full gap-2 group z-10">
                                                <div className="bg-primary/40 dark:bg-primary/30 hover:bg-primary w-full rounded-t-lg transition-all duration-300" style={{ height: '90%' }}></div>
                                                <span className="text-xs font-bold text-slate-400">Apr</span>
                                            </div>
                                            <div className="flex flex-col items-center w-full gap-2 group z-10">
                                                <div className="bg-primary/40 dark:bg-primary/30 hover:bg-primary w-full rounded-t-lg transition-all duration-300" style={{ height: '65%' }}></div>
                                                <span className="text-xs font-bold text-slate-400">May</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Risk Analysis Card */}
                                <RiskGauge />
                            </div>
                        </>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
