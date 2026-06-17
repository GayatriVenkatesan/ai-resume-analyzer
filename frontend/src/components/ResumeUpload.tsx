import React, { useState, useRef } from 'react';
import { Upload, FileText, AlertCircle, CheckCircle, Trash2 } from 'lucide-react';

interface ResumeUploadProps {
  onFileSelect: (file: File) => void;
  onFileClear: () => void;
  selectedFile: File | null;
}

export const ResumeUpload: React.FC<ResumeUploadProps> = ({
  onFileSelect,
  onFileClear,
  selectedFile
}) => {
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
  const maxSizeBytes = 5 * 1024 * 1024; // 5MB

  const validateAndSelectFile = (file: File) => {
    setError(null);

    // Validate type
    const fileExtension = file.name.split('.').pop()?.toLowerCase();
    const isValidType = allowedTypes.includes(file.type) || ['pdf', 'docx'].includes(fileExtension || '');
    if (!isValidType) {
      setError('Invalid file type. Only PDF and DOCX documents are accepted.');
      return;
    }

    // Validate size
    if (file.size > maxSizeBytes) {
      setError('File is too large. Maximum allowed size is 5MB.');
      return;
    }

    onFileSelect(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSelectFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndSelectFile(e.target.files[0]);
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold text-slate-100 mb-3 flex items-center gap-2">
        <Upload className="w-5 h-5 text-brand-400" />
        Upload Resume
      </h3>

      {!selectedFile ? (
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={onButtonClick}
          className={`flex flex-col items-center justify-center w-full min-h-[180px] p-6 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300 ${
            dragActive
              ? 'border-brand-500 bg-brand-500/10'
              : 'border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/60'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept=".pdf,.docx"
            onChange={handleChange}
          />
          <div className="flex flex-col items-center justify-center text-center">
            <div className="p-3 bg-brand-500/10 text-brand-400 rounded-full mb-3">
              <Upload className="w-8 h-8" />
            </div>
            <p className="text-sm font-medium text-slate-200">
              Drag & drop your resume here, or <span className="text-brand-400 underline decoration-brand-400/50 hover:text-brand-300">browse</span>
            </p>
            <p className="text-xs text-slate-500 mt-2">
              Supports PDF and DOCX files up to 5MB
            </p>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between p-4 bg-slate-900 border border-slate-800 rounded-2xl">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 bg-brand-500/10 text-brand-400 rounded-xl">
              <FileText className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-200 truncate">
                {selectedFile.name}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-slate-500">
                  {formatFileSize(selectedFile.size)}
                </span>
                <span className="w-1 h-1 rounded-full bg-slate-700" />
                <span className="text-xs text-emerald-400 flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" /> Ready for Analysis
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onFileClear();
              setError(null);
            }}
            className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all"
            title="Remove File"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      )}

      {error && (
        <div className="flex items-start gap-2.5 mt-3 p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-300 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};
