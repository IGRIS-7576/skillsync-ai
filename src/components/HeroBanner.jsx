import React from 'react';
import { Target, Award, Code2, Users } from 'lucide-react';

export default function HeroBanner() {
  return (
    <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
      <div style={{ 
        display: 'inline-flex', 
        alignItems: 'center', 
        gap: '0.5rem', 
        padding: '0.35rem 1rem', 
        borderRadius: '30px', 
        background: 'rgba(0, 242, 254, 0.08)', 
        border: '1px solid rgba(0, 242, 254, 0.25)', 
        marginBottom: '1rem' 
      }}>
        <Award size={16} color="var(--primary-cyan)" />
        <span style={{ fontSize: '0.825rem', fontWeight: '600', color: 'var(--primary-cyan)' }}>
          IIC 8.0 • Department of CSE [Data Science] Project
        </span>
      </div>

      <h2 style={{ fontSize: '2.5rem', fontWeight: '800', lineHeight: 1.2, marginBottom: '0.75rem' }}>
        Intelligent Skill Verification & <span className="gradient-text">Employability Platform</span>
      </h2>
      
      <p style={{ maxWidth: '750px', margin: '0 auto 1.75rem auto', color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.6 }}>
        Proactively diagnose skill alignment against real-time industry recruiter requirements using 
        <strong style={{ color: 'var(--text-main)' }}> Sentence-BERT Vector Search</strong>, 
        <strong style={{ color: 'var(--text-main)' }}> GitHub Code Verification</strong>, and 
        <strong style={{ color: 'var(--text-main)' }}> AI Resume Optimization</strong>.
      </p>

      {/* Feature Highlights Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
        gap: '1rem', 
        maxWidth: '1000px', 
        margin: '0 auto' 
      }}>
        <div className="glass-panel" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ padding: '0.5rem', background: 'rgba(0, 242, 254, 0.1)', borderRadius: '8px' }}>
            <Target size={20} color="var(--primary-cyan)" />
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '0.875rem', fontWeight: '700' }}>Direct JD Parsing</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Match company recruiter targets</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ padding: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '8px' }}>
            <Code2 size={20} color="var(--color-success)" />
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '0.875rem', fontWeight: '700' }}>GitHub Code Verifier</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Validate real repo contributions</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ padding: '0.5rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '8px' }}>
            <Users size={20} color="#818cf8" />
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '0.875rem', fontWeight: '700' }}>T&P Placement Dashboard</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Batch-wide skill analytics</div>
          </div>
        </div>
      </div>
    </div>
  );
}
