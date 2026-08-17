import React, { useState } from 'react';
import { Github, Search, CheckCircle2, AlertCircle, Code, Star, Loader2 } from 'lucide-react';
import { fetchGitHubUserData } from '../utils/githubApi';

export default function GithubVerifier({ onGithubVerified, githubData }) {
  const [usernameInput, setUsernameInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!usernameInput.trim()) return;

    setLoading(true);
    setErrorMsg('');
    const result = await fetchGitHubUserData(usernameInput);
    setLoading(false);

    if (result.error) {
      setErrorMsg(result.error);
    } else {
      onGithubVerified(result);
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Github size={18} color="var(--primary-cyan)" /> 2. GitHub Code Verifier
        </h3>
        <span className="badge badge-success">API Live</span>
      </div>

      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
        Cross-verify resume claims against actual public code repositories and commit logs.
      </p>

      {/* GitHub Username Search Input */}
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <input
            type="text"
            placeholder="Enter GitHub username (e.g. torvalds, octocat)"
            value={usernameInput}
            onChange={(e) => setUsernameInput(e.target.value)}
            style={{
              width: '100%',
              background: 'rgba(0, 0, 0, 0.3)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.65rem 0.75rem 0.65rem 2.25rem',
              color: 'var(--text-main)',
              fontSize: '0.85rem'
            }}
          />
          <Github size={15} color="var(--text-muted)" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
        </div>
        <button type="submit" disabled={loading} className="btn-primary" style={{ padding: '0.65rem 1rem' }}>
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />} Search
        </button>
      </form>

      {errorMsg && (
        <div style={{ padding: '0.65rem', borderRadius: '6px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#f87171', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1rem' }}>
          <AlertCircle size={15} /> {errorMsg}
        </div>
      )}

      {/* Verified Developer Card */}
      {githubData && githubData.verified && (
        <div style={{
          padding: '1rem',
          borderRadius: 'var(--radius-sm)',
          background: 'rgba(16, 185, 129, 0.05)',
          border: '1px solid rgba(16, 185, 129, 0.25)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <img 
              src={githubData.avatarUrl} 
              alt={githubData.username}
              style={{ width: '42px', height: '42px', borderRadius: '50%', border: '2px solid var(--color-success)' }} 
            />
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                {githubData.name} <CheckCircle2 size={15} color="var(--color-success)" />
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                @{githubData.username} • {githubData.publicRepos} Repositories
              </div>
            </div>
          </div>

          {/* Top Languages Verified */}
          <div style={{ marginTop: '0.75rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Code size={13} /> Verified Languages in Repositories:
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {githubData.topLanguages.map((l, i) => (
                <span key={i} className="badge badge-success" style={{ fontSize: '0.7rem' }}>
                  {l.language} ({l.count})
                </span>
              ))}
            </div>
          </div>

          {/* Bonus verification status */}
          <div style={{ marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--color-success)', fontWeight: '600' }}>
            ✨ +{githubData.totalStars > 0 ? '6' : '4'}% Match Bonus Applied for GitHub Code Verification
          </div>
        </div>
      )}
    </div>
  );
}
