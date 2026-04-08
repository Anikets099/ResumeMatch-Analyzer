import React, { useState, useRef } from 'react';
import { Upload, FileText, X, Loader2 } from 'lucide-react';
import * as pdfjs from 'pdfjs-dist';
import pdfWorker from 'pdfjs-dist/build/pdf.worker.mjs?url';
import mammoth from 'mammoth';

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker;

const ResumeUpload = ({ onUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [pastedText, setPastedText] = useState('');
  const [mode, setMode] = useState('upload');
  const [isParsing, setIsParsing] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFile = async (file) => {
    setIsParsing(true);
    setError(null);
    try {
      let text = '';
      const fileType = file.name.split('.').pop()?.toLowerCase();

      if (fileType === 'pdf') {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
        let fullText = '';
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          const strings = content.items.map((item) => item.str);
          fullText += strings.join(' ') + '\n';
        }
        text = fullText;
      } else if (fileType === 'docx') {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        text = result.value;
      } else if (fileType === 'txt' || fileType === 'md') {
        text = await file.text();
      } else {
        throw new Error('Unsupported file type. Please use PDF, DOCX, or TXT.');
      }

      if (text.trim().length < 50) {
        throw new Error('The file seems too short or empty. Please check the content.');
      }

      onUpload(text);
    } catch (err) {
      console.error('File parsing error:', err);
      setError(err.message || 'Failed to parse the file. Try pasting the text instead.');
    } finally {
      setIsParsing(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleSubmit = () => {
    if (pastedText.trim()) {
      onUpload(pastedText);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="flex gap-4 mb-6 justify-center">
        <button
          onClick={() => { setMode('upload'); setError(null); }}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
            mode === 'upload' ? 'bg-white text-black' : 'bg-white/5 text-white/60 hover:bg-white/10'
          }`}
        >
          Upload File
        </button>
        <button
          onClick={() => { setMode('paste'); setError(null); }}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
            mode === 'paste' ? 'bg-white text-black' : 'bg-white/5 text-white/60 hover:bg-white/10'
          }`}
        >
          Paste Text
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-3">
          <X className="w-4 h-4 cursor-pointer" onClick={() => setError(null)} />
          {error}
        </div>
      )}

      {mode === 'upload' ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative h-64 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center transition-all cursor-pointer group ${
            isDragging ? 'border-emerald-500 bg-emerald-500/5 scale-[1.02]' : 'border-white/10 bg-white/5 hover:border-white/20'
          }`}
        >
          {isParsing ? (
            <div className="flex flex-col items-center">
              <Loader2 className="w-10 h-10 text-emerald-500 animate-spin mb-4" />
              <p className="text-lg font-medium">Parsing your resume...</p>
            </div>
          ) : (
            <>
              <div className="p-4 rounded-full bg-white/5 mb-4 group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-emerald-500" />
              </div>
              <p className="text-lg font-medium mb-1">Drag and drop or click to upload</p>
              <p className="text-sm text-white/40">Supports PDF, DOCX, TXT</p>
            </>
          )}
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".pdf,.docx,.txt,.md"
            className="hidden" 
          />
        </div>
      ) : (
        <div className="glass rounded-2xl p-6 border-white/10">
          <textarea
            value={pastedText}
            onChange={(e) => setPastedText(e.target.value)}
            placeholder="Paste your resume text here..."
            className="w-full h-64 bg-transparent border-none focus:ring-0 text-white/80 placeholder:text-white/20 resize-none font-sans leading-relaxed"
          />
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleSubmit}
              disabled={!pastedText.trim() || isParsing}
              className="px-8 py-3 rounded-xl gradient-bg text-white font-bold hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isParsing && <Loader2 className="w-4 h-4 animate-spin" />}
              Analyze Resume
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeUpload;
