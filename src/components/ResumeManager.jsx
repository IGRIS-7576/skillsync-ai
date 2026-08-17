import React, { useState } from 'react';
import { FileText, Plus, Trash2, Eye, UploadCloud, CheckCircle, Files } from 'lucide-react';
import { SAMPLE_RESUMES } from '../data/sampleResumes';

import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

const extractPdfText = async (file) => {
  const arrayBuffer = await file.arrayBuffer();

  const pdf = await pdfjsLib.getDocument({
    data: arrayBuffer,
  }).promise;

  let fullText = '';

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
    const page = await pdf.getPage(pageNumber);

    const content = await page.getTextContent();

    const pageText = content.items
      .map((item) => item.str)
      .join(' ');

    fullText += pageText + '\n';
  }

  return fullText;
};

export default function ResumeManager({ onResumeSelect, currentResume }) {
  const [resumes, setResumes] = useState([
    { id: 'default-1', label: 'Data Science Resume', source: SAMPLE_RESUMES[0], addedAt: 'Pre-loaded' },
  ]);
  const [pasteMode, setPasteMode] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newText, setNewText] = useState('');

  // Handle multiple file uploads at once
  const handleMultiFileUpload = (e) => {
    const handleMultipleUpload = async (e) => {
  const files = Array.from(e.target.files || []);

  if (files.length === 0) return;

  for (const file of files) {
    try {
      let text = '';

      if (file.type === 'application/pdf') {
        text = await extractPdfText(file);
      } else {
        text = await file.text();
      }

      console.log('=================================');
      console.log('RESUME FILE:', file.name);
      console.log('EXTRACTED RESUME TEXT:');
      console.log(text);
      console.log('=================================');

      const newResume = {
        id: 'file-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8),

        label: file.name.replace(/\.(pdf|txt|docx)$/i, ''),

        source: {
          id: 'file-' + Date.now(),
          name: file.name,
          rawText: text,
        },

        addedAt: new Date().toLocaleTimeString(),
      };

      setResumes((prev) => [...prev, newResume]);
      onResumeSelect(newResume.source);
    } catch (error) {
      console.error('Error reading resume:', error);
      alert('Could not read ${file.name}');
    }
  }

  // Reset file input so the same file can be selected again
  e.target.value = '';
};
  };

  const handleAddResume = () => {
    if (!newLabel.trim() || !newText.trim()) return;
    const newRes = {
      id: 'custom-' + Date.now(),
      label: newLabel.trim(),
      source: { id: 'custom-' + Date.now(), name: newLabel.trim(), rawText: newText.trim() },
      addedAt: new Date().toLocaleTimeString()
    };
    setResumes(prev => [...prev, newRes]);
    onResumeSelect(newRes.source);
    setNewLabel('');
    setNewText('');
    setPasteMode(false);
  };

  const handleAddSample = (sample) => {
    const exists = resumes.find(r => r.source?.id === sample.id);
    if (exists) return;
    setResumes(prev => [...prev, {
      id: sample.id,
      label: sample.name + ' Resume',
      source: sample,
      addedAt: new Date().toLocaleTimeString()
    }]);
  };

  const handleRemove = (id) => {
    setResumes(prev => prev.filter(r => r.id !== id));
  };

  const isActive = (r) => currentResume?.id === r.source?.id || currentResume?.name === r.source?.name;

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <FileText size={18} color="var(--primary-cyan)" /> Resume Manager
        </h3>
        <span className="badge badge-info">{resumes.length} Resume(s)</span>
      </div>

      {/* Multi-File Upload Zone */}
      <div style={{
        border: '2px dashed rgba(0, 242, 254, 0.35)',
        borderRadius: 'var(--radius-sm)',
        padding: '1rem',
        textAlign: 'center',
        background: 'rgba(0, 242, 254, 0.03)',
        marginBottom: '1rem',
        cursor: 'pointer',
        transition: 'all 0.2s ease'
      }}>
        <input
          type="file"
          accept=".pdf,.txt,.doc,.docx"
          multiple
          onChange={handleMultiFileUpload}
          style={{ display: 'none' }}
          id="multiFileInput"
        />
        <label htmlFor="multiFileInput" style={{ cursor: 'pointer', display: 'block' }}>
          <Files size={28} color="var(--primary-cyan)" style={{ margin: '0 auto 0.5rem auto' }} />
          <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--primary-cyan)' }}>
            Drop or Click to Upload Multiple Resumes
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
            Select multiple PDF / TXT files at once (Ctrl+Click or Shift+Click)
          </div>
        </label>
      </div>

      {/* Resume List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem', maxHeight: '210px', overflowY: 'auto' }}>
        {resumes.map(r => (
          <div key={r.id} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '0.55rem 0.75rem', borderRadius: 'var(--radius-sm)',
            border: isActive(r) ? '1px solid var(--primary-cyan)' : '1px solid var(--border-color)',
            background: isActive(r) ? 'rgba(0, 242, 254, 0.08)' : 'rgba(255,255,255,0.02)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, minWidth: 0 }}>
              {isActive(r) && <CheckCircle size={14} color="var(--primary-cyan)" style={{ flexShrink: 0 }} />}
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.8rem', fontWeight: '700', color: isActive(r) ? 'var(--primary-cyan)' : 'var(--text-main)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.label}</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{r.addedAt}</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.3rem', flexShrink: 0 }}>
              <button onClick={() => onResumeSelect(r.source)} className="btn-secondary" style={{ padding: '0.2rem 0.4rem', fontSize: '0.65rem' }}>
                <Eye size={10} /> Analyze
              </button>
              <button onClick={() => handleRemove(r.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-danger)', padding: '0.2rem' }}>
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Add Sample Resumes */}
      <div style={{ marginBottom: '0.75rem' }}>
        <div style={{ fontSize: '0.7rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>Quick Add Samples:</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
          {SAMPLE_RESUMES.map(s => (
            <button key={s.id} onClick={() => handleAddSample(s)} className="btn-secondary" style={{ padding: '0.2rem 0.45rem', fontSize: '0.65rem' }}>
              <Plus size={10} /> {s.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Add Custom Resume */}
      {!pasteMode ? (
        <button onClick={() => setPasteMode(true)} className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '0.45rem', fontSize: '0.85rem' }}>
          <Plus size={14} /> Paste New Resume Text
        </button>
      ) : (
        <div style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', padding: '0.75rem', background: 'rgba(0,0,0,0.2)' }}>
          <input
            type="text"
            placeholder="Resume Label (e.g. Web Dev Resume)"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            style={{ width: '100%', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '0.4rem 0.6rem', color: 'var(--text-main)', fontSize: '0.8rem', marginBottom: '0.4rem' }}
          />
          <textarea
            rows={3}
            placeholder="Paste resume text here..."
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            style={{ width: '100%', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '0.4rem 0.6rem', color: 'var(--text-main)', fontSize: '0.8rem', resize: 'none', marginBottom: '0.4rem' }}
          />
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            <button onClick={handleAddResume} className="btn-primary" style={{ flex: 1, justifyContent: 'center', padding: '0.35rem', fontSize: '0.8rem' }}>
              <Plus size={13} /> Save
            </button>
            <button onClick={() => setPasteMode(false)} className="btn-secondary" style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
