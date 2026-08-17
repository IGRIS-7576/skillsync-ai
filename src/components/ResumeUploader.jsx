import React, { useState } from 'react';
import { UploadCloud, FileText, CheckCircle, Sparkles, RefreshCw } from 'lucide-react';
import { SAMPLE_RESUMES } from '../data/sampleResumes';

export default function ResumeUploader({ onResumeSelect, currentResume }) {
  const [activeTab, setActiveTab] = useState('sample');
  const [pastedText, setPastedText] = useState('');
  const [fileName, setFileName] = useState('');

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target.result;
        onResumeSelect({
          name: file.name.replace('.pdf', '').replace('.txt', ''),
          rawText: text || 'Sample extracted resume content from ' + file.name
        });
      };
      reader.readAsText(file);
    }
  };

  const handleTextSubmit = () => {
    if (pastedText.trim()) {
      onResumeSelect({
        name: 'Custom Pasted Resume',
        rawText: pastedText
      });
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <FileText size={18} color="var(--primary-cyan)" /> 1. Input Resume & Profile
        </h3>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>NLP Engine Ready</span>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
        <button
          onClick={() => setActiveTab('sample')}
          style={{
            padding: '0.4rem 0.85rem',
            borderRadius: '6px',
            border: 'none',
            fontSize: '0.825rem',
            fontWeight: '600',
            cursor: 'pointer',
            background: activeTab === 'sample' ? 'rgba(0, 242, 254, 0.15)' : 'transparent',
            color: activeTab === 'sample' ? 'var(--primary-cyan)' : 'var(--text-muted)'
          }}
        >
          Sample Resumes
        </button>
        <button
          onClick={() => setActiveTab('upload')}
          style={{
            padding: '0.4rem 0.85rem',
            borderRadius: '6px',
            border: 'none',
            fontSize: '0.825rem',
            fontWeight: '600',
            cursor: 'pointer',
            background: activeTab === 'upload' ? 'rgba(0, 242, 254, 0.15)' : 'transparent',
            color: activeTab === 'upload' ? 'var(--primary-cyan)' : 'var(--text-muted)'
          }}
        >
          Upload PDF / TXT
        </button>
        <button
          onClick={() => setActiveTab('paste')}
          style={{
            padding: '0.4rem 0.85rem',
            borderRadius: '6px',
            border: 'none',
            fontSize: '0.825rem',
            fontWeight: '600',
            cursor: 'pointer',
            background: activeTab === 'paste' ? 'rgba(0, 242, 254, 0.15)' : 'transparent',
            color: activeTab === 'paste' ? 'var(--primary-cyan)' : 'var(--text-muted)'
          }}
        >
          Paste Resume Text
        </button>
      </div>

      {/* Tab Content: Sample Resumes */}
      {activeTab === 'sample' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
            Select a pre-loaded student resume for instant live testing:
          </p>
          {SAMPLE_RESUMES.map(res => {
            const isSelected = currentResume?.id === res.id || currentResume?.name === res.name;
            return (
              <div 
                key={res.id}
                onClick={() => onResumeSelect(res)}
                style={{
                  padding: '0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  border: isSelected ? '1px solid var(--primary-cyan)' : '1px solid var(--border-color)',
                  background: isSelected ? 'rgba(0, 242, 254, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.875rem', fontWeight: '700', color: isSelected ? 'var(--primary-cyan)' : 'var(--text-main)' }}>
                    {res.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {res.title}
                  </div>
                </div>
                {isSelected && <CheckCircle size={18} color="var(--primary-cyan)" />}
              </div>
            );
          })}
        </div>
      )}

      {/* Tab Content: Upload File */}
      {activeTab === 'upload' && (
        <div style={{
          border: '2px dashed var(--border-color)',
          borderRadius: 'var(--radius-sm)',
          padding: '2rem 1rem',
          textAlign: 'center',
          background: 'rgba(255, 255, 255, 0.01)'
        }}>
          <UploadCloud size={36} color="var(--primary-cyan)" style={{ margin: '0 auto 0.75rem auto' }} />
          <p style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.25rem' }}>
            {fileName ? `Loaded: ${fileName}` : 'Click or Drag & Drop Resume File'}
          </p>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Supports PDF, TXT files
          </p>
          <input 
            type="file" 
            accept=".pdf,.txt" 
            onChange={handleFileUpload} 
            style={{ display: 'none' }} 
            id="fileInput"
          />
          <label htmlFor="fileInput" className="btn-secondary" style={{ cursor: 'pointer' }}>
            Choose Local File
          </label>
        </div>
      )}

      {/* Tab Content: Paste Text */}
      {activeTab === 'paste' && (
        <div>
          <textarea
            rows={6}
            placeholder="Paste raw resume text here (Skills, Projects, Education)..."
            value={pastedText}
            onChange={(e) => setPastedText(e.target.value)}
            style={{
              width: '100%',
              background: 'rgba(0, 0, 0, 0.3)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.75rem',
              color: 'var(--text-main)',
              fontSize: '0.825rem',
              fontFamily: 'var(--font-mono)',
              resize: 'none',
              marginBottom: '0.75rem'
            }}
          />
          <button onClick={handleTextSubmit} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            <Sparkles size={16} /> Parse Resume Text
          </button>
        </div>
      )}
    </div>
  );
}
