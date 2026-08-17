import React, { useState } from 'react';
import { Briefcase, MapPin, IndianRupee, Users, ExternalLink, ChevronDown, ChevronUp, Sparkles, TrendingUp } from 'lucide-react';
import { JOB_ROLES } from '../data/jobRolesData';

export default function JobDiscovery({ parsedResume, githubData }) {
  const [expanded, setExpanded] = useState(null);

  // Calculate match for ALL roles automatically
const studentSkills = new Set(
  (parsedResume?.extractedSkills || [])
    .map(s => {
      const name = typeof s === "string" ? s : s.name;
      return name?.toLowerCase().trim();
    })
    .filter(Boolean)
);
    console.log("RESUME SKILLS:", [...studentSkills]);
console.log("PARSED RESUME:", parsedResume);

  if (githubData?.verified && githubData?.topLanguages) {
    githubData.topLanguages.forEach(l => studentSkills.add(l.language.toLowerCase()));
  }

 const roleMatches = JOB_ROLES.map(role => {
  let earned = 0;
  let total = 0;

  const matched = [];
  const missing = [];

role.requiredSkills.forEach(skill => {
  const requiredSkill = skill.name
    .toLowerCase()
    .trim()
    .replace(/[._-]/g, "");

  total += skill.tfidfWeight;

  const isMatched = [...studentskills].some(studentSkill => {
    const resumeSkill = String(studentSkill)
      .toLowerCase()
      .trim()
      .replace(/[._-]/g, "");

    return (
      resumeSkill === requiredSkill ||
      resumeSkill.includes(requiredSkill) ||
      requiredSkill.includes(resumeSkill)
    );
  });

  if (isMatched) {
    earned += skill.tfidfWeight;
    matched.push(skill.name);
  } else {
    missing.push(skill.name);
  }
});

  const score =
    total > 0
      ? Math.round((earned / total) * 100)
      : 0;

  return {
    ...role,
    score,
    matched,
    missing
  };
}).sort((a, b) => b.score - a.score);

  const getScoreColor = (s) => s >= 75 ? '#10b981' : s >= 50 ? '#f59e0b' : '#ef4444';
  const getScoreLabel = (s) => s >= 75 ? 'Highly Qualified' : s >= 50 ? 'Moderate Alignment' : 'Needs Skill Elevation';

  const sampleVacancies = [
  { company: 'Tata Consultancy Services', location: 'Hyderabad', type: 'Full-Time' },
  { company: 'Deloitte India', location: 'Bengaluru', type: 'Full-Time' },
  { company: 'Tech Mahindra', location: 'Pune', type: 'Internship + PPO' },
  { company: 'Accenture', location: 'Chennai', type: 'Full-Time' },
  { company: 'Wipro', location: 'Hyderabad', type: 'Full-Time' },
  { company: 'Infosys', location: 'Bengaluru', type: 'Full-Time' },
  { company: 'HCLTech', location: 'Noida', type: 'Full-Time' },
  { company: 'Cognizant', location: 'Chennai', type: 'Full-Time' },
  { company: 'Capgemini', location: 'Pune', type: 'Full-Time' },
  { company: 'IBM India', location: 'Bengaluru', type: 'Full-Time' },
  { company: 'LTIMindtree', location: 'Hyderabad', type: 'Full-Time' },
  { company: 'Mphasis', location: 'Pune', type: 'Full-Time' }

  ];

  return (
    <div className="glass-panel" style={{ padding: '1.75rem', marginBottom: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Briefcase size={22} color="var(--primary-cyan)" /> Auto Skill-to-Role Discovery & Job Vacancies
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
            AI automatically matches your resume skills to all available career paths, sorted by alignment score.
          </p>
        </div>
        <span className="badge badge-info"><Sparkles size={12} /> {roleMatches.length} Roles Analyzed</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {roleMatches.map((role, idx) => {
          const color = getScoreColor(role.score);
          const isOpen = expanded === role.id;

          return (
            <div key={role.id} style={{
              borderRadius: 'var(--radius-sm)',
              border: idx === 0 ? `1px solid ${color}` : '1px solid var(--border-color)',
              background: idx === 0 ? `${color}08` : 'rgba(255,255,255,0.02)',
              overflow: 'hidden'
            }}>
              {/* Role Header Row */}
              <div
                onClick={() => setExpanded(isOpen ? null : role.id)}
                style={{
                  padding: '1rem 1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  flexWrap: 'wrap',
                  gap: '0.75rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
                  {/* Rank */}
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '50%',
                    background: idx === 0 ? color : 'rgba(255,255,255,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.8rem', fontWeight: '800',
                    color: idx === 0 ? '#070b14' : 'var(--text-muted)'
                  }}>
                    #{idx + 1}
                  </div>

                  <div>
                    <div style={{ fontSize: '0.95rem', fontWeight: '700' }}>
                      {role.title}
                      {idx === 0 && <span style={{ marginLeft: '0.5rem', fontSize: '0.7rem', color, fontWeight: '600' }}>★ Best Match</span>}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '0.15rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}><IndianRupee size={11} /> {role.avgSalary}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}><Users size={11} /> {role.openVacancies} Open Vacancies</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.3rem', fontWeight: '800', color }}>{Number(role.score)}%</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{getScoreLabel(Number(role.score))}</div>
                  </div>
                  {isOpen ? <ChevronUp size={18} color="var(--text-muted)" /> : <ChevronDown size={18} color="var(--text-muted)" />}
                </div>
              </div>

              {/* Expanded Details */}
              {isOpen && (
                <div style={{ padding: '0 1.25rem 1.25rem 1.25rem', borderTop: '1px solid var(--border-color)' }}>
                  
                  {/* Skill Breakdown */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--color-success)', marginBottom: '0.35rem' }}>✅ Matched Skills:</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                        {role.matched.length > 0 ? role.matched.map((s, i) => (
                          <span key={i} className="badge badge-success" style={{ fontSize: '0.7rem' }}>{s}</span>
                        )) : <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>None matched</span>}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--color-danger)', marginBottom: '0.35rem' }}>🔴 Missing Skills:</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                        {role.missing.length > 0 ? role.missing.map((s, i) => (
                          <span key={i} className="badge badge-danger" style={{ fontSize: '0.7rem' }}>{s}</span>
                        )) : <span style={{ fontSize: '0.75rem', color: 'var(--color-success)' }}>All skills matched!</span>}
                      </div>
                    </div>
                  </div>

                  {/* Job Vacancy Cards */}
                  {role.score >= 0 && (
                  <div style={{ marginBottom: '1rem' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--primary-cyan)', marginBottom: '0.5rem' }}>

                      💼 Open Vacancies for {role.title}:
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.5rem' }}>
                      {sampleVacancies.slice(0,(role.score) >= 95 ? 10 :
                      (role.score) >= 92 ? 8 :
                      (role.score) >= 89 ? 5 :
                      (role.score) >= 85 ? 3 :
                      (role.score) >= 80 ? 2 : 0).map((v, i) => (
                        <div key={i} style={{
                          padding: '0.65rem',
                          borderRadius: '6px',
                          background: 'rgba(0,0,0,0.25)',
                          border: '1px solid var(--border-color)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.25rem'
                        }}>
                          <div style={{ fontSize: '0.825rem', fontWeight: '700' }}>{v.company}</div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                            <MapPin size={10} /> {v.location} • {v.type}
                          </div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>💰 {role.avgSalary}</div>
                          {(role.score) > 0 && (
                          <a
                            href={`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(role.title)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-primary"
                            style={{ marginTop: '0.35rem', padding: '0.3rem 0.5rem', fontSize: '0.7rem', justifyContent: 'center' }}
                          >
                            <ExternalLink size={11} /> Quick Apply
                          </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                  )}

                  {/* Certifications */}
                  {role.certifications && role.certifications.length > 0 && (
                    <div>
                      <div style={{ fontSize: '0.8rem', fontWeight: '700', color: '#fbbf24', marginBottom: '0.35rem' }}>📜 Recommended Certifications:</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                        {role.certifications.map((c, i) => (
                          <span key={i} className="badge badge-warning" style={{ fontSize: '0.7rem' }}>{c}</span>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
