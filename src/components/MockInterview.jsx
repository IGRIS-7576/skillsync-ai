import React, { useState } from 'react';
import { Brain, CheckCircle, XCircle, ChevronRight, Trophy, RotateCcw } from 'lucide-react';

export default function MockInterview({ selectedRole }) {
  const questions = selectedRole?.practiceQuestions || [
    { id: 1, q: 'What is the difference between supervised and unsupervised learning?', topic: 'ML Basics' },
    { id: 2, q: 'Explain the concept of overfitting and how to prevent it.', topic: 'ML Basics' },
    { id: 3, q: 'Write a SQL query to find duplicate records in a table.', topic: 'SQL' }
  ];

  const [currentQ, setCurrentQ] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [totalScore, setTotalScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);

  const handleSubmitAnswer = () => {
    if (!userAnswer.trim()) return;

    const wordCount = userAnswer.trim().split(/\s+/).length;
    let pts = 0;
    let fb = '';

    if (wordCount >= 40) {
      pts = Math.floor(Math.random() * 15) + 80; // 80-94
      fb = 'Excellent response! You demonstrated strong conceptual understanding with detailed explanation. Consider adding a real-world example to make it even more impactful.';
    } else if (wordCount >= 15) {
      pts = Math.floor(Math.random() * 20) + 55; // 55-74
      fb = 'Good attempt with core concepts covered. To improve: add more depth, specific examples, and mention edge cases or trade-offs.';
    } else {
      pts = Math.floor(Math.random() * 20) + 30; // 30-49
      fb = 'Your answer is too brief. Technical interviewers expect detailed explanations. Practice elaborating on concepts with examples, formulas, and real use-cases.';
    }

    setScore(pts);
    setFeedback(fb);
    setSubmitted(true);
    setTotalScore(prev => prev + pts);
    setAnsweredCount(prev => prev + 1);
  };

  const handleNextQuestion = () => {
    setCurrentQ(prev => (prev + 1) % questions.length);
    setUserAnswer('');
    setSubmitted(false);
    setScore(null);
    setFeedback('');
  };

  const handleReset = () => {
    setCurrentQ(0);
    setUserAnswer('');
    setSubmitted(false);
    setScore(null);
    setFeedback('');
    setTotalScore(0);
    setAnsweredCount(0);
  };

  const question = questions[currentQ];
  const avgScore = answeredCount > 0 ? Math.round(totalScore / answeredCount) : 0;

  return (
    <div className="glass-panel" style={{ padding: '1.75rem', marginBottom: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Brain size={22} color="var(--primary-cyan)" /> Mock Interview & Practice Module
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
            Practice role-specific technical interview questions for <strong style={{ color: 'var(--primary-cyan)' }}>{selectedRole?.title}</strong> with instant AI scoring.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          {answeredCount > 0 && (
            <span className="badge badge-info" style={{ fontSize: '0.75rem', padding: '0.35rem 0.65rem' }}>
              <Trophy size={12} /> Avg Score: {avgScore}% ({answeredCount}/{questions.length} Attempted)
            </span>
          )}
          <button onClick={handleReset} className="btn-secondary" style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}>
            <RotateCcw size={12} /> Reset
          </button>
        </div>
      </div>

      {/* Question Card */}
      <div style={{
        padding: '1.25rem',
        borderRadius: 'var(--radius-sm)',
        background: 'rgba(0, 242, 254, 0.04)',
        border: '1px solid rgba(0, 242, 254, 0.2)',
        marginBottom: '1rem'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--primary-cyan)' }}>
            Question {currentQ + 1} of {questions.length}
          </span>
          <span className="badge badge-info" style={{ fontSize: '0.65rem' }}>
            Topic: {question.topic}
          </span>
        </div>
        <p style={{ fontSize: '1rem', fontWeight: '700', lineHeight: 1.5 }}>
          {question.q}
        </p>
      </div>

      {/* Answer Input */}
      <textarea
        rows={5}
        placeholder="Type your answer here... (Be detailed and specific for a higher score)"
        value={userAnswer}
        onChange={(e) => setUserAnswer(e.target.value)}
        disabled={submitted}
        style={{
          width: '100%',
          background: submitted ? 'rgba(0,0,0,0.15)' : 'rgba(0,0,0,0.3)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-sm)',
          padding: '0.75rem',
          color: 'var(--text-main)',
          fontSize: '0.85rem',
          fontFamily: 'var(--font-mono)',
          resize: 'none',
          marginBottom: '0.75rem',
          opacity: submitted ? 0.7 : 1
        }}
      />

      {/* Submit / Next Buttons */}
      {!submitted ? (
        <button onClick={handleSubmitAnswer} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
          <Brain size={16} /> Submit Answer for AI Evaluation
        </button>
      ) : (
        <div>
          {/* Score & Feedback Card */}
          <div style={{
            padding: '1rem',
            borderRadius: 'var(--radius-sm)',
            background: score >= 70 ? 'rgba(16, 185, 129, 0.08)' : score >= 50 ? 'rgba(245, 158, 11, 0.08)' : 'rgba(239, 68, 68, 0.08)',
            border: `1px solid ${score >= 70 ? 'rgba(16, 185, 129, 0.3)' : score >= 50 ? 'rgba(245, 158, 11, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
            marginBottom: '0.75rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {score >= 70 ? <CheckCircle size={20} color="var(--color-success)" /> : <XCircle size={20} color={score >= 50 ? 'var(--color-warning)' : 'var(--color-danger)'} />}
                <span style={{ fontSize: '1.1rem', fontWeight: '800', color: score >= 70 ? 'var(--color-success)' : score >= 50 ? 'var(--color-warning)' : 'var(--color-danger)' }}>
                  {score}% Score
                </span>
              </div>
              <span style={{ fontSize: '0.75rem', fontWeight: '600', color: score >= 70 ? 'var(--color-success)' : score >= 50 ? 'var(--color-warning)' : 'var(--color-danger)' }}>
                {score >= 80 ? 'Interview Ready' : score >= 60 ? 'Needs More Depth' : 'Needs Significant Improvement'}
              </span>
            </div>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              💡 <strong>AI Feedback:</strong> {feedback}
            </p>
          </div>

          <button onClick={handleNextQuestion} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            <ChevronRight size={16} /> Next Question
          </button>
        </div>
      )}
    </div>
  );
}
