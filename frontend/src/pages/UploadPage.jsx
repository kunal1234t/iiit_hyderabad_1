import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import FileUpload from '../components/FileUpload';
import { uploadFile } from '../api/api';

const UploadPage = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleUpload = async (file) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await uploadFile(file);
            if (response.data && response.data.path) {
                localStorage.setItem("reportPath", response.data.path);
                navigate("/dashboard");
            } else {
                setError("Invalid response from server.");
            }
        } catch (err) {
            console.error("Upload error:", err);
            setError("Backend connection failed. Please ensure the API server is running.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100">
            <Sidebar />
            
            <main className="flex-1 ml-64 min-h-screen">
                <Header title="Upload Center" icon="cloud_upload" />
                
                <div className="p-8 max-w-5xl mx-auto">
                    <div className="mb-10">
                        <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Upload Financial Report</h2>
                        <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">Securely upload your financial documents for automated AI analysis and trend forecasting.</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg border border-red-200 dark:border-red-800 flex items-center gap-3">
                            <span className="material-symbols-outlined">error</span>
                            <span className="font-medium">{error}</span>
                        </div>
                    )}
                    
                    <FileUpload onUpload={handleUpload} isLoading={isLoading} />
                    
                    {/* Recent Activity Section */}
                    <div className="mt-12">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Recent Uploads</h3>
                            <a href="#" className="text-primary font-semibold text-sm hover:underline">View all history</a>
                        </div>
                        
                        <div className="grid gap-4">
                            {/* Activity Item 1 */}
                            <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg flex items-center justify-center">
                                        <span className="material-symbols-outlined">description</span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">Q3_Revenue_Report_2023.pdf</p>
                                        <p className="text-xs text-slate-500">Uploaded 2 hours ago • 4.2 MB</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-400">Completed</span>
                                    <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded">
                                        <span className="material-symbols-outlined text-slate-400">more_vert</span>
                                    </button>
                                </div>
                            </div>
                            
                            {/* Activity Item 2 */}
                            <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg flex items-center justify-center">
                                        <span className="material-symbols-outlined">table_view</span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">Monthly_Expenses_Oct.xlsx</p>
                                        <p className="text-xs text-slate-500">Uploaded yesterday • 1.8 MB</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-400">Processing</span>
                                    <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded">
                                        <span className="material-symbols-outlined text-slate-400">more_vert</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default UploadPage;
