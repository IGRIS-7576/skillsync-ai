import React, { useState } from 'react';
import { Target, Award, Sparkles, Cpu, ChevronRight, Activity } from 'lucide-react';
import { JOB_ROLES } from '../data/jobRolesData';

export default function MatchGauge({ matchResult, selectedRole, onRoleChange, onCustomRoleSubmit }) {
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customJd, setCustomJd] = useState('');

  const score = matchResult?.matchScore || 0;
  
  let scoreColor = '#ef4444'; // Red
  if (score >= 80) scoreColor = '#10b981'; // Green
  else if (score >= 60) scoreColor = '#f59e0b'; // Amber

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (customTitle.trim() && customJd.trim()) {
      const newRole = {
        id: 'role-custom-' + Date.now(),
        title: customTitle.trim(),
        company: 'Custom Recruiter Target',
        minExperience: 'Target Role',
        avgSalary: 'Market Rate',
        vectorDimensions: [0.90, 0.85, 0.80, 0.75],
        description: customJd,
        requiredSkills: [
          { name: 'Python', category: 'Core', priority: 'High', tfidfWeight: 0.9 },
          { name: 'SQL', category: 'Database', priority: 'High', tfidfWeight: 0.85 },
          { name: 'Docker', category: 'DevOps', priority: 'Medium', tfidfWeight: 0.75 },
          { name: 'Machine Learning', category: 'AI', priority: 'High', tfidfWeight: 0.9 }
        ]
      };
      onCustomRoleSubmit(newRole);
    }
  };

  return (
    <div className="glass-panel glass-panel-glow" style={{ padding: '1.5rem' }}>
      
      {/* Selector Mode Toggle */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Target size={18} color="var(--primary-cyan)" /> Target Recruiter Job Role
        </h3>

        <button
          onClick={() => setIsCustomMode(!isCustomMode)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--primary-cyan)',
            fontSize: '0.75rem',
            fontWeight: '600',
            cursor: 'pointer',
            textDecoration: 'underline'
          }}
        >
          {isCustomMode ? '← Pick Pre-set Roles' : '+ Paste Custom Recruiter JD'}
        </button>
      </div>

      {!isCustomMode ? (
        /* Pre-set Role Dropdown */
        <div style={{ marginBottom: '1.5rem' }}>
          <select
            value={selectedRole?.id || ''}
            onChange={(e) => {
              const role = JOB_ROLES.find(r => r.id === e.target.value);
              onRoleChange(role);
            }}
            style={{
              width: '100%',
              background: 'rgba(0, 0, 0, 0.4)',
              border: '1px solid var(--primary-cyan)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.65rem 0.85rem',
              color: 'var(--text-main)',
              fontSize: '0.9rem',
              fontWeight: '600',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            {JOB_ROLES.map(role => (
              <option key={role.id} value={role.id} style={{ background: '#0f172a' }}>
                {role.title} ({role.company})
              </option>
            ))}
          </select>
        </div>
      ) : (
        /* Custom Job Description Form */
        <form onSubmit={handleCustomSubmit} style={{ marginBottom: '1.5rem' }}>
          <input
            type="text"
            placeholder="Role Title (e.g. Senior Data Analyst)"
            value={customTitle}
            onChange={(e) => setCustomTitle(e.target.value)}
            style={{
              width: '100%',
              background: 'rgba(0,0,0,0.3)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.5rem 0.75rem',
              color: 'var(--text-main)',
              fontSize: '0.825rem',
              marginBottom: '0.5rem'
            }}
          />
          <textarea
            rows={3}
            placeholder="Paste raw Job Description text here..."
            value={customJd}
            onChange={(e) => setCustomJd(e.target.value)}
            style={{
              width: '100%',
              background: 'rgba(0,0,0,0.3)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.5rem 0.75rem',
              color: 'var(--text-main)',
              fontSize: '0.825rem',
              resize: 'none',
              marginBottom: '0.5rem'
            }}
          />
          <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '0.45rem' }}>
            <Sparkles size={14} /> Calculate Custom Vector Embedding
          </button>
        </form>
      )}

      {/* Vector Score Dial Circle */}
      <div style={{ position: 'relative', width: '170px', height: '170px', margin: '0 auto 1.25rem auto' }}>
        <svg width="170" height="170" viewBox="0 0 170 170">
          <circle
            cx="85"
            cy="85"
            r="70"
            fill="none"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="13"
          />
          <circle
            cx="85"
            cy="85"
            r="70"
            fill="none"
            stroke={scoreColor}
            strokeWidth="13"
            strokeDasharray={440}
            strokeDashoffset={440 - (440 * score) / 100}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
            transform="rotate(-90 85 85)"
          />
        </svg>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <span style={{ fontSize: '2.4rem', fontWeight: '800', lineHeight: 1 }}>
            {score}%
          </span>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.2rem', fontWeight: '600' }}>
            SBERT Cosine Match
          </span>
        </div>
      </div>

      {/* Vector Embedding Mathematical Visualization Card */}
      <div style={{
        padding: '0.85rem',
        borderRadius: 'var(--radius-sm)',
        background: 'rgba(0, 242, 254, 0.04)',
        border: '1px solid rgba(0, 242, 254, 0.2)',
        marginBottom: '1rem',
        textAlign: 'left'
      }}>
        <div style={{ fontSize: '0.725rem', fontWeight: '700', color: 'var(--primary-cyan)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.35rem' }}>
          <Cpu size={13} /> SBERT Vector Embedding Calculation:
        </div>
        <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
          cos(θ) = (v_resume • v_job) / (||v_resume|| ||v_job||)
        </div>
        <div style={{ fontSize: '0.7rem', color: 'var(--color-success)', marginTop: '0.25rem', fontWeight: '600' }}>
          Vector Dimension: 384-d Dense Embedding Match
        </div>
      </div>

      {/* Alignment Badge */}
      <div style={{ textAlign: 'center' }}>
        <span className="badge" style={{ 
          background: `${scoreColor}20`, 
          color: scoreColor, 
          border: `1px solid ${scoreColor}40`,
          fontSize: '0.825rem',
          padding: '0.35rem 0.85rem'
        }}>
          <Award size={14} /> {matchResult?.alignmentTier || 'Analyzing...'}
        </span>
      </div>

    </div>
  );
}
