import React from 'react';
import { Youtube, ExternalLink, GraduationCap, Video, Sparkles, BookOpen, AlertCircle } from 'lucide-react';

export default function ProjectRoadmap({ selectedRole, matchResult }) {
  const missingAndDevSkills = [
    ...(matchResult?.targetPriorities || []),
    ...(matchResult?.developmentSkills || [])
  ];

  return (
    <div className="glass-panel" style={{ padding: '1.75rem', marginBottom: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Youtube size={22} color="#ff0000" /> AI Course & YouTube Video Recommender
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
            Curated high-impact video tutorials & online courses to bridge your specific missing skills for <strong style={{ color: 'var(--primary-cyan)' }}>{selectedRole?.title}</strong>.
          </p>
        </div>

        <span className="badge badge-danger" style={{ padding: '0.4rem 0.75rem' }}>
          <AlertCircle size={13} /> {missingAndDevSkills.length} Skills Needing Elevation
        </span>
      </div>

      {missingAndDevSkills.length === 0 ? (
        <div style={{ padding: '2.5rem', textAlign: 'center', background: 'rgba(16, 185, 129, 0.05)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
          <Sparkles size={32} color="var(--color-success)" style={{ margin: '0 auto 0.75rem auto' }} />
          <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--color-success)' }}>Outstanding! Full Skill Alignment Achieved</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Your resume possesses all high-priority and secondary skill requirements for {selectedRole?.title}.
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
          {missingAndDevSkills.map((skill, index) => {
            const yt = skill.youtube || {
              title: `${skill.name} Crash Course & Tutorial`,
              channel: 'Tech Education Channel',
              duration: '2.5 Hours',
              url: `https://www.youtube.com/results?search_query=${encodeURIComponent(skill.name + ' tutorial')}`
            };

            const courseUrl = skill.courseLink || `https://www.coursera.org/search?query=${encodeURIComponent(skill.name)}`;

            return (
              <div 
                key={index}
                className="glass-panel"
                style={{
                  padding: '1.25rem',
                  background: 'rgba(15, 23, 42, 0.9)',
                  border: skill.priority === 'High' ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid rgba(245, 158, 11, 0.3)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  {/* Skill Badge */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--text-main)' }}>
                      {skill.name}
                    </span>
                    <span className={skill.priority === 'High' ? 'badge badge-danger' : 'badge badge-warning'}>
                      {skill.priority === 'High' ? '🔴 Critical Target' : '🟡 Recommended'}
                    </span>
                  </div>

                  {/* YouTube Card Box */}
                  <div style={{
                    padding: '0.85rem',
                    borderRadius: '8px',
                    background: 'rgba(255, 0, 0, 0.05)',
                    border: '1px solid rgba(255, 0, 0, 0.2)',
                    marginBottom: '1rem'
                  }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: '700', color: '#ff4d4d', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.35rem' }}>
                      <Video size={13} /> Recommended YouTube Tutorial:
                    </div>
                    <div style={{ fontSize: '0.875rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '0.35rem', lineHeight: 1.3 }}>
                      {yt.title}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between' }}>
                      <span>Channel: <strong>{yt.channel}</strong></span>
                      <span>⏱️ {yt.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
                  <a
                    href={yt.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                    style={{ flex: 1, padding: '0.45rem 0.75rem', fontSize: '0.75rem', justifyContent: 'center', background: 'linear-gradient(135deg, #ff0000 0%, #cc0000 100%)', color: '#fff' }}
                  >
                    <Youtube size={14} /> Watch YouTube Video
                  </a>
                  <a
                    href={courseUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                    style={{ flex: 1, padding: '0.45rem 0.75rem', fontSize: '0.75rem', justifyContent: 'center' }}
                  >
                    <GraduationCap size={14} /> Course Link
                  </a>
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
