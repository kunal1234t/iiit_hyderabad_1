import React, { useRef, useState } from 'react';

const FileUpload = ({ onUpload, isLoading }) => {
    const [file, setFile] = useState(null);
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0]);
        }
    };

    const handleAnalyze = () => {
        if (file) {
            onUpload(file);
        }
    };

    return (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-12">
                <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept=".pdf,.xlsx,.csv"
                    onChange={handleFileChange}
                />
                <div 
                    onClick={() => fileInputRef.current.click()}
                    className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/50 py-20 px-6 transition-all hover:border-primary/50 group cursor-pointer"
                >
                    <div className="w-16 h-16 bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined !text-4xl">cloud_upload</span>
                    </div>
                    {file ? (
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{file.name}</h3>
                    ) : (
                        <>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Drag &amp; drop files here or click to browse</h3>
                            <p className="text-slate-500 dark:text-slate-400 text-center max-w-md">
                                Supported formats: <span className="font-semibold text-slate-700 dark:text-slate-200">PDF, XLSX, CSV</span> (Maximum file size: 25MB)
                            </p>
                            <button className="mt-8 px-6 py-2.5 bg-white dark:bg-slate-700 text-slate-700 dark:text-white border border-slate-200 dark:border-slate-600 rounded-lg font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors shadow-sm pointer-events-none">
                                Select Files
                            </button>
                        </>
                    )}
                </div>
                <div className="mt-10 flex flex-col items-center">
                    <button 
                        onClick={handleAnalyze}
                        disabled={!file || isLoading}
                        className={`w-full max-w-md py-4 rounded-xl font-bold text-lg transition-opacity flex items-center justify-center gap-3 shadow-lg ${!file || isLoading ? 'bg-slate-400 text-white cursor-not-allowed shadow-none' : 'bg-primary text-white hover:opacity-90 shadow-primary/20'}`}
                    >
                        {isLoading ? (
                            <span className="material-symbols-outlined animate-spin">progress_activity</span>
                        ) : (
                            <span className="material-symbols-outlined">analytics</span>
                        )}
                        {isLoading ? 'Uploading...' : 'Analyze Report'}
                    </button>
                    <p className="mt-4 text-xs text-slate-400 flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">lock</span>
                        Your data is encrypted and processed according to SOC2 standards
                    </p>
                </div>
            </div>
        </div>
    );
};

export default FileUpload;
