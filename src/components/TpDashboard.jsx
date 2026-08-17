import React from 'react';
import { Building2, Users, AlertTriangle, TrendingUp, Calendar, Download, Sparkles, CheckCircle2 } from 'lucide-react';

export default function TpDashboard() {
  const batchStats = {
    totalStudents: 120,
    evaluatedStudents: 114,
    avgMatchScore: 74,
    topPlacementTier: '68 Students Ready for 8+ LPA',
    batchName: 'CMR Technical Campus • CSE (Data Science) 2026 Batch'
  };

  const batchSkillDeficits = [
    { skill: 'Docker & Containerization', missingPercentage: 68, category: 'DevOps / Deployment', urgency: 'High' },
    { skill: 'PyTorch & Deep Learning', missingPercentage: 54, category: 'AI/ML Advanced', urgency: 'High' },
    { skill: 'PostgreSQL & pgvector', missingPercentage: 48, category: 'Database', urgency: 'Medium' },
    { skill: 'FastAPI Microservices', missingPercentage: 42, category: 'Backend/ML', urgency: 'Medium' },
    { skill: 'System Architecture', missingPercentage: 35, category: 'Engineering', urgency: 'Low' }
  ];

  return (
    <div style={{ marginTop: '1.5rem' }}>
      
      {/* Header Banner */}
      <div className="glass-panel glass-panel-glow" style={{ padding: '1.75rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <span className="badge badge-info"><Building2 size={12} /> Institutional T&P Dean Dashboard</span>
              <span className="badge badge-success"><CheckCircle2 size={12} /> Live Batch Sync</span>
            </div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: '800' }}>
              Training & Placement Cohort Analytics
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {batchStats.batchName}
            </p>
          </div>

          <button className="btn-primary">
            <Download size={16} /> Export Batch Skill Report (PDF)
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="glass-panel" style={{ padding: '1.25rem' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Users size={15} color="var(--primary-cyan)" /> Total Batch Size
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: '800' }}>
            {batchStats.evaluatedStudents} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: '400' }}>/ {batchStats.totalStudents}</span>
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--color-success)', marginTop: '0.25rem' }}>
            95% Student Profile Completion
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.25rem' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <TrendingUp size={15} color="var(--color-success)" /> Batch Avg Match Score
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--color-success)' }}>
            {batchStats.avgMatchScore}%
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            +12% vs Previous Academic Year
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.25rem' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Sparkles size={15} color="#fbbf24" /> Placement Readiness Tier
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#fbbf24', marginTop: '0.35rem' }}>
            {batchStats.topPlacementTier}
          </div>
        </div>
      </div>

      {/* Main Grid: Missing Skill Deficits & Recommended Workshops */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        
        {/* Batch Deficit Heatmap Table */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertTriangle size={18} color="var(--color-danger)" /> Top Skill Deficits Across Cohort
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {batchSkillDeficits.map((item, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', marginBottom: '0.35rem' }}>
                  <span style={{ fontWeight: '700' }}>{item.skill}</span>
                  <span style={{ color: 'var(--color-danger)', fontWeight: '700' }}>{item.missingPercentage}% Students Lacking</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${item.missingPercentage}%`, height: '100%', background: 'linear-gradient(90deg, #f59e0b 0%, #ef4444 100%)', borderRadius: '4px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Campus Workshops */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar size={18} color="var(--primary-cyan)" /> AI-Triggered Campus Workshops
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ padding: '0.85rem', borderRadius: 'var(--radius-sm)', background: 'rgba(0, 242, 254, 0.05)', border: '1px solid rgba(0, 242, 254, 0.2)' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--primary-cyan)' }}>
                🛠️ 2-Day Hands-on Docker & Kubernetes Bootcamp
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                Recommended for: 68% of CSE Data Science Batch • Target Date: 22nd Aug 2026
              </div>
            </div>

            <div style={{ padding: '0.85rem', borderRadius: 'var(--radius-sm)', background: 'rgba(99, 102, 241, 0.05)', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#818cf8' }}>
                🧠 Advanced PyTorch & Model Deployment Workshop
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                Recommended for: 54% of CSE Data Science Batch • Target Date: 28th Aug 2026
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
