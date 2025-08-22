
import React, { useCallback, useState } from 'react';
import { UploadIcon } from './icons/Icons';

interface FileUploaderProps {
    onFileUpload: (file: File) => void;
    isLoading: boolean;
    error: string | null;
}

function FileUploader({ onFileUpload, isLoading, error }: FileUploaderProps): React.ReactNode {
    const [isDragging, setIsDragging] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onFileUpload(e.target.files[0]);
        }
    };

    const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            if (e.dataTransfer.files[0].type === 'application/pdf') {
                onFileUpload(e.dataTransfer.files[0]);
            } else {
                alert('Please upload a PDF file.');
            }
        }
    }, [onFileUpload]);

    const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    return (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-gray-800">
            {isLoading ? (
                <>
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-400"></div>
                    <p className="mt-4 text-lg font-semibold text-gray-300">Processing Document...</p>
                    <p className="text-gray-500">This may take a moment.</p>
                </>
            ) : (
                <>
                    <label
                        htmlFor="pdf-upload"
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        onDragEnter={handleDragEnter}
                        onDragLeave={handleDragLeave}
                        className={`w-full max-w-lg p-10 border-2 border-dashed rounded-lg cursor-pointer transition-colors
                            ${isDragging ? 'border-indigo-500 bg-gray-700' : 'border-gray-600 hover:border-gray-500'}`}
                    >
                        <div className="flex flex-col items-center justify-center space-y-4">
                            <UploadIcon className="w-16 h-16 text-gray-500" />
                            <p className="text-xl font-semibold text-gray-300">Drag & drop your PDF here</p>
                            <p className="text-gray-500">or click to select a file</p>
                        </div>
                        <input
                            id="pdf-upload"
                            type="file"
                            className="hidden"
                            accept=".pdf"
                            onChange={handleFileChange}
                        />
                    </label>
                    {error && <p className="mt-4 text-red-400">{error}</p>}
                </>
            )}
        </div>
    );
}

export default FileUploader;
