import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import ResumeManager from './components/ResumeManager';
import GithubVerifier from './components/GithubVerifier';
import MatchGauge from './components/MatchGauge';
import SkillMatrix from './components/SkillMatrix';
import JobDiscovery from './components/JobDiscovery';
import ProjectRoadmap from './components/ProjectRoadmap';
import BulletOptimizer from './components/BulletOptimizer';
import MockInterview from './components/MockInterview';
import TpDashboard from './components/TpDashboard';

import { SAMPLE_RESUMES } from './data/sampleResumes';
import { JOB_ROLES } from './data/jobRolesData';
import { parseResumeText } from './utils/nlpParser';
import { calculateSkillMatch } from './utils/vectorMatcher';

export default function App() {
  const [activeMode, setActiveMode] = useState('student');
  const [currentResume, setCurrentResume] = useState(SAMPLE_RESUMES[0]);
  const [selectedRole, setSelectedRole] = useState(JOB_ROLES[0]);
  const [githubData, setGithubData] = useState(null);

  // Compute NLP Parse & SBERT Match Vector
  const parsedResume = parseResumeText(currentResume?.rawText || '');
  const matchResult = calculateSkillMatch(parsedResume, selectedRole, githubData);

  const handleCustomRoleSubmit = (newRole) => {
    setSelectedRole(newRole);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar activeMode={activeMode} setActiveMode={setActiveMode} />

      <main style={{ maxWidth: '1280px', margin: '0 auto', width: '100%', padding: '1.5rem 1.5rem 4rem 1.5rem', flex: 1 }}>
        <HeroBanner />

        {activeMode === 'student' ? (
          <div>
            {/* Section 1: Resume Manager & GitHub Verifier */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
              gap: '1.5rem', 
              marginBottom: '1.5rem' 
            }}>
              <ResumeManager 
                onResumeSelect={(res) => setCurrentResume(res)} 
                currentResume={currentResume}
              />
              <GithubVerifier 
                onGithubVerified={(data) => setGithubData(data)} 
                githubData={githubData}
              />
            </div>

            {/* Section 2: Vector Embedding Match Dial & Skill Alignment Matrix */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
              gap: '1.5rem', 
              marginBottom: '1.5rem' 
            }}>
              <MatchGauge 
                matchResult={matchResult}
                selectedRole={selectedRole}
                onRoleChange={(role) => setSelectedRole(role)}
                onCustomRoleSubmit={handleCustomRoleSubmit}
              />
              <SkillMatrix 
                matchResult={matchResult}
              />
            </div>

            {/* Section 3: Auto Skill-to-Role Discovery & Job Vacancies */}
            <JobDiscovery 
              parsedResume={parsedResume}
              githubData={githubData}
            />

            {/* Section 4: AI Course & YouTube Video Recommender */}
            <ProjectRoadmap 
              selectedRole={selectedRole}
              matchResult={matchResult}
            />

            {/* Section 5: Mock Interview & Practice Module */}
            <MockInterview 
              selectedRole={selectedRole}
            />

            {/* Section 6: AI Resume Bullet Optimizer */}
            <BulletOptimizer />
          </div>
        ) : (
          /* Institutional T&P Dean Dashboard View */
          <TpDashboard />
        )}

      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border-color)', padding: '1.25rem', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
        CMR Technical Campus • Department of CSE [Data Science] in association with IIC 8.0 • Team DATAZOIDS
      </footer>
    </div>
  );
}
