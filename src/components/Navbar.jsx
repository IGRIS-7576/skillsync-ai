import React from 'react';
import { Cpu, ShieldCheck, Building2, User, Sparkles } from 'lucide-react';

export default function Navbar({ activeMode, setActiveMode }) {
  return (
    <header className="glass-panel" style={{ borderRadius: '0 0 16px 16px', borderTop: 'none', position: 'sticky', top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0.85rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: '10px', 
            background: 'var(--gradient-primary)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(0, 242, 254, 0.4)'
          }}>
            <Cpu size={22} color="#070b14" strokeWidth={2.5} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: '800', letterSpacing: '-0.5px' }}>
              SkillSync <span className="gradient-text">AI</span>
            </h1>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '-2px' }}>
              CMR Technical Campus • CSE [Data Science]
            </p>
          </div>
        </div>

        {/* View Mode Switcher: Student View vs T&P Dean View */}
        <div style={{ 
          display: 'flex', 
          background: 'rgba(255, 255, 255, 0.05)', 
          padding: '4px', 
          borderRadius: '30px', 
          border: '1px solid var(--border-color)' 
        }}>
          <button 
            onClick={() => setActiveMode('student')}
            style={{
              padding: '0.45rem 1.1rem',
              borderRadius: '20px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: activeMode === 'student' ? 'var(--gradient-primary)' : 'transparent',
              color: activeMode === 'student' ? '#070b14' : 'var(--text-muted)',
              transition: 'all 0.2s ease'
            }}
          >
            <User size={15} /> Student Workspace
          </button>

          <button 
            onClick={() => setActiveMode('admin')}
            style={{
              padding: '0.45rem 1.1rem',
              borderRadius: '20px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: activeMode === 'admin' ? 'var(--gradient-accent)' : 'transparent',
              color: activeMode === 'admin' ? '#ffffff' : 'var(--text-muted)',
              transition: 'all 0.2s ease'
            }}
          >
            <Building2 size={15} /> T&P Placement Dashboard
          </button>
        </div>

        {/* Tech Badges */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className="badge badge-info" style={{ gap: '0.3rem' }}>
            <Sparkles size={12} /> SBERT Vector Matching
          </span>
          <span className="badge badge-success" style={{ gap: '0.3rem' }}>
            <ShieldCheck size={12} /> GitHub Verified
          </span>
        </div>

      </div>
    </header>
  );
}
