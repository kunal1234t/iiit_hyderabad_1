import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { generateCam } from '../api/api';

const CamPage = () => {
    const [analysis, setAnalysis] = useState({
        financial_summary: "No summary available.",
        risk_analysis: "No risk analysis available."
    });
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState(null);
    const [camPath, setCamPath] = useState(null);

    useEffect(() => {
        const storedAnalysis = localStorage.getItem("analysis");
        if (storedAnalysis) {
            try {
                setAnalysis(JSON.parse(storedAnalysis));
            } catch (e) {
                console.error("Failed to parse stored analysis", e);
            }
        }
    }, []);

    const handleGenerate = async () => {
        setIsGenerating(true);
        setError(null);
        setCamPath(null);

        try {
            const res = await generateCam(analysis.financial_summary, analysis.risk_analysis);
            if (res.data && res.data.cam_path) {
                setCamPath(res.data.cam_path);
            } else {
                setError("Failed to generate CAM. Invalid response.");
            }
        } catch (err) {
            console.error("CAM Generation error:", err);
            setError("Backend connection failed. Please ensure the API server is running.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100">
            <Sidebar />
            
            <main className="flex-1 ml-64 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="h-16 flex items-center justify-between px-8 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark z-10 w-full relative">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                                <span className="material-symbols-outlined text-sm">search</span>
                            </span>
                            <input 
                                type="text" 
                                className="bg-slate-100 dark:bg-slate-800 border-none rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary w-64 transition-all" 
                                placeholder="Search reports..." 
                            />
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                            <span className="material-symbols-outlined">notifications</span>
                        </button>
                    </div>
                </header>
                
                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-background-dark p-8 w-full relative">
                    <div className="max-w-5xl mx-auto pb-12">
                        {/* Title Section */}
                        <div className="mb-8 flex items-end justify-between">
                            <div>
                                <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Credit Appraisal Memo (CAM)</h1>
                                <p className="text-slate-500 dark:text-slate-400 mt-2">Preview and generate the formal credit decision document.</p>
                            </div>
                            
                            <button 
                                onClick={handleGenerate}
                                disabled={isGenerating}
                                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold shadow-lg transition-all ${isGenerating ? 'bg-slate-300 dark:bg-slate-800 text-slate-500 cursor-not-allowed text-sm' : 'bg-primary hover:bg-opacity-90 text-white shadow-primary/20 text-sm'}`}
                            >
                                {isGenerating ? (
                                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                                ) : (
                                    <span className="material-symbols-outlined">description</span>
                                )}
                                {isGenerating ? 'Generating...' : 'Generate CAM'}
                            </button>
                        </div>
                        
                        {error && (
                            <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg border border-red-200 dark:border-red-800 flex items-center gap-3">
                                <span className="material-symbols-outlined">error</span>
                                <span className="font-medium">{error}</span>
                            </div>
                        )}

                        {camPath && (
                            <div className="mb-6 p-4 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400 rounded-lg border border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400">check_circle</span>
                                    <span className="font-semibold">CAM Report generated successfully!</span>
                                </div>
                                <a 
                                    href={`http://127.0.0.1:8000/${camPath}`} 
                                    download 
                                    className="px-4 py-2 bg-emerald-600 text-white rounded-lg font-bold text-sm hover:bg-emerald-700 transition"
                                >
                                    Download CAM Report
                                </a>
                            </div>
                        )}

                        {/* Report Document */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                            <div className="h-2 bg-primary"></div>
                            
                            <div className="p-10 space-y-12">
                                {/* Section 1: Executive Summary */}
                                <section>
                                    <div className="flex items-center gap-3 mb-6">
                                        <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg">article</span>
                                        <h3 className="text-xl font-bold dark:text-white">AI Financial Summary</h3>
                                    </div>
                                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                                        {analysis.financial_summary}
                                    </p>
                                </section>

                                <hr className="border-slate-100 dark:border-slate-800" />

                                {/* Section 2: Risk Assessment */}
                                <section>
                                    <div className="flex items-center gap-3 mb-6">
                                        <span className="material-symbols-outlined text-amber-500 bg-amber-500/10 p-2 rounded-lg">warning</span>
                                        <h3 className="text-xl font-bold text-amber-600 dark:text-amber-500">AI Risk Analysis</h3>
                                    </div>
                                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                                        {analysis.risk_analysis}
                                    </p>
                                </section>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CamPage;
