import React, { useState } from 'react';
import { Layers, CheckCircle2, Clock, AlertTriangle, Github } from 'lucide-react';

export default function SkillMatrix({ matchResult }) {
  const [filter, setFilter] = useState('all');

  const allSkills = [
    ...(matchResult?.matchedSkills || []),
    ...(matchResult?.developmentSkills || []),
    ...(matchResult?.targetPriorities || [])
  ];

  const filteredSkills = allSkills.filter(item => {
    if (filter === 'matched') return item.status === 'Matched';
    if (filter === 'developing') return item.status === 'Development Potential';
    if (filter === 'missing') return item.status === 'Target Priority';
    return true;
  });

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Layers size={18} color="var(--primary-cyan)" /> 3. Skill Alignment Matrix
        </h3>

        {/* Filter Buttons */}
        <div style={{ display: 'flex', gap: '0.35rem', background: 'rgba(0, 0, 0, 0.3)', padding: '3px', borderRadius: '8px' }}>
          <button
            onClick={() => setFilter('all')}
            style={{
              padding: '0.3rem 0.65rem',
              borderRadius: '6px',
              border: 'none',
              fontSize: '0.75rem',
              fontWeight: '600',
              cursor: 'pointer',
              background: filter === 'all' ? 'rgba(255, 255, 255, 0.15)' : 'transparent',
              color: 'var(--text-main)'
            }}
          >
            All ({allSkills.length})
          </button>
          <button
            onClick={() => setFilter('matched')}
            style={{
              padding: '0.3rem 0.65rem',
              borderRadius: '6px',
              border: 'none',
              fontSize: '0.75rem',
              fontWeight: '600',
              cursor: 'pointer',
              background: filter === 'matched' ? 'rgba(16, 185, 129, 0.2)' : 'transparent',
              color: '#34d399'
            }}
          >
            Matched ({matchResult?.matchedSkills?.length || 0})
          </button>
          <button
            onClick={() => setFilter('developing')}
            style={{
              padding: '0.3rem 0.65rem',
              borderRadius: '6px',
              border: 'none',
              fontSize: '0.75rem',
              fontWeight: '600',
              cursor: 'pointer',
              background: filter === 'developing' ? 'rgba(245, 158, 11, 0.2)' : 'transparent',
              color: '#fbbf24'
            }}
          >
            Developing ({matchResult?.developmentSkills?.length || 0})
          </button>
          <button
            onClick={() => setFilter('missing')}
            style={{
              padding: '0.3rem 0.65rem',
              borderRadius: '6px',
              border: 'none',
              fontSize: '0.75rem',
              fontWeight: '600',
              cursor: 'pointer',
              background: filter === 'missing' ? 'rgba(239, 68, 68, 0.2)' : 'transparent',
              color: '#f87171'
            }}
          >
            Target Priority ({matchResult?.targetPriorities?.length || 0})
          </button>
        </div>
      </div>

      {/* Matrix Items List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', maxHeight: '340px', overflowY: 'auto' }}>
        {filteredSkills.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            No skills match this filter criteria.
          </div>
        ) : (
          filteredSkills.map((item, index) => {
            let badgeClass = 'badge-danger';
            let Icon = AlertTriangle;
            if (item.status === 'Matched') {
              badgeClass = 'badge-success';
              Icon = CheckCircle2;
            } else if (item.status === 'Development Potential') {
              badgeClass = 'badge-warning';
              Icon = Clock;
            }

            return (
              <div 
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.75rem 0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-color)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <Icon size={16} className={item.status === 'Matched' ? 'color-success' : ''} />
                  <div>
                    <span style={{ fontSize: '0.875rem', fontWeight: '700' }}>{item.name}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '0.5rem' }}>
                      • {item.category}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {item.verifiedOnGithub && (
                    <span className="badge badge-info" style={{ fontSize: '0.65rem' }}>
                      <Github size={10} /> GitHub Verified
                    </span>
                  )}
                  <span className={`badge ${badgeClass}`}>
                    {item.status}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
