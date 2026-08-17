import React, { useState } from 'react';
import { Sparkles, Wand2, ArrowRight, Check } from 'lucide-react';
import { generateBulletOptimization } from '../utils/vectorMatcher';

export default function BulletOptimizer() {
  const [inputBullet, setInputBullet] = useState('Worked on a machine learning model for student score prediction.');
  const [targetSkill, setTargetSkill] = useState('Scikit-Learn');
  const [optimizedResult, setOptimizedResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleOptimize = () => {
    const result = generateBulletOptimization(inputBullet, targetSkill);
    setOptimizedResult(result);
    setCopied(false);
  };

  const handleCopy = () => {
    if (optimizedResult) {
      navigator.clipboard.writeText(optimizedResult.optimized);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Wand2 size={18} color="var(--primary-cyan)" /> 4. AI Resume Bullet Optimizer
        </h3>
        <span className="badge badge-info" style={{ gap: '0.3rem' }}>
          <Sparkles size={12} /> Gen-AI Powered
        </span>
      </div>

      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
        Transform weak resume experience bullets into quantified, high-impact action statements built for ATS screening.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', alignItems: 'start' }}>
        
        {/* Input Controls */}
        <div>
          <label style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.35rem', display: 'block' }}>
            Original Experience Bullet Point:
          </label>
          <textarea
            rows={3}
            value={inputBullet}
            onChange={(e) => setInputBullet(e.target.value)}
            placeholder="e.g. Created a web page using HTML and React"
            style={{
              width: '100%',
              background: 'rgba(0, 0, 0, 0.3)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.65rem',
              color: 'var(--text-main)',
              fontSize: '0.85rem',
              fontFamily: 'var(--font-mono)',
              resize: 'none',
              marginBottom: '0.75rem'
            }}
          />

          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.25rem', display: 'block' }}>
                Target Highlight Skill:
              </label>
              <input
                type="text"
                value={targetSkill}
                onChange={(e) => setTargetSkill(e.target.value)}
                style={{
                  width: '100%',
                  background: 'rgba(0, 0, 0, 0.3)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.5rem',
                  color: 'var(--text-main)',
                  fontSize: '0.825rem'
                }}
              />
            </div>
          </div>

          <button onClick={handleOptimize} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            <Wand2 size={16} /> Optimize Resume Bullet
          </button>
        </div>

        {/* Output Box */}
        <div style={{
          padding: '1rem',
          borderRadius: 'var(--radius-sm)',
          background: 'rgba(0, 242, 254, 0.04)',
          border: '1px solid rgba(0, 242, 254, 0.2)',
          minHeight: '160px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--primary-cyan)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Sparkles size={14} /> ATS-Quantified Resume Output:
            </div>
            
            <p style={{ fontSize: '0.875rem', lineHeight: 1.6, color: 'var(--text-main)', fontFamily: 'var(--font-mono)', background: 'rgba(0,0,0,0.3)', padding: '0.75rem', borderRadius: '6px', borderLeft: '3px solid var(--primary-cyan)' }}>
              {optimizedResult ? optimizedResult.optimized : 'Click "Optimize Resume Bullet" above to generate an enhanced ATS statement.'}
            </p>
          </div>

          {optimizedResult && (
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.75rem' }}>
              <button onClick={handleCopy} className="btn-secondary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.75rem' }}>
                {copied ? <Check size={14} color="var(--color-success)" /> : <ArrowRight size={14} />}
                {copied ? 'Copied!' : 'Copy Optimized Bullet'}
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
