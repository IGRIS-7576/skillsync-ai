// Comprehensive dictionary of technical skills to match against text
const SKILL_DICTIONARY = [
  // Programming Languages
  { name: 'Python', category: 'Language', aliases: ['python', 'py'] },
  { name: 'JavaScript', category: 'Language', aliases: ['javascript', 'js', 'es6'] },
  { name: 'TypeScript', category: 'Language', aliases: ['typescript', 'ts'] },
  { name: 'SQL', category: 'Language', aliases: ['sql', 'mysql', 'postgresql', 'sqlite'] },
  { name: 'C++', category: 'Language', aliases: ['c++', 'cpp'] },
  { name: 'Java', category: 'Language', aliases: ['java'] },

  // AI / Data Science
  { name: 'Machine Learning', category: 'AI/ML', aliases: ['machine learning', 'ml', 'supervised learning'] },
  { name: 'Deep Learning', category: 'AI/ML', aliases: ['deep learning', 'neural networks'] },
  { name: 'Pandas', category: 'Data Science', aliases: ['pandas'] },
  { name: 'NumPy', category: 'Data Science', aliases: ['numpy'] },
  { name: 'Scikit-Learn', category: 'AI/ML', aliases: ['scikit-learn', 'sklearn'] },
  { name: 'PyTorch', category: 'AI/ML', aliases: ['pytorch', 'torch'] },
  { name: 'TensorFlow', category: 'AI/ML', aliases: ['tensorflow', 'tf'] },
  { name: 'NLP', category: 'AI/ML', aliases: ['nlp', 'natural language processing', 'spacy', 'bert', 'sbert'] },
  { name: 'Computer Vision', category: 'AI/ML', aliases: ['computer vision', 'opencv', 'yolo'] },
  { name: 'FastAPI', category: 'Backend/ML', aliases: ['fastapi'] },
  { name: 'Flask', category: 'Backend/ML', aliases: ['flask'] },

  // Web & Cloud / DevOps
  { name: 'React.js', category: 'Frontend', aliases: ['react', 'react.js', 'reactjs'] },
  { name: 'Node.js', category: 'Backend', aliases: ['node', 'node.js', 'nodejs', 'express'] },
  { name: 'Docker', category: 'DevOps', aliases: ['docker', 'containerization', 'containers'] },
  { name: 'Kubernetes', category: 'DevOps', aliases: ['kubernetes', 'k8s'] },
  { name: 'Git', category: 'Tools', aliases: ['git', 'github', 'gitlab'] },
  { name: 'AWS', category: 'Cloud', aliases: ['aws', 'amazon web services', 's3', 'ec2'] },
  { name: 'Linux', category: 'OS', aliases: ['linux', 'bash', 'shell'] },
  { name: 'CI/CD', category: 'DevOps', aliases: ['ci/cd', 'github actions', 'jenkins'] }
];

export function parseResumeText(text) {
  if (!text || text.trim().length === 0) {
    return {
      extractedSkills: [],
      wordCount: 0,
      projectCount: 0,
      rawText: ''
    };
  }

  const normalizedText = text.toLowerCase();
  const foundSkills = [];

  SKILL_DICTIONARY.forEach(skillObj => {
    const isMatched = skillObj.aliases.some(alias => {
      // RegEx with word boundary to prevent partial matches like "js" in "json"
      const regex = new RegExp(`\\b${alias.replace('+', '\\+')}\\b`, 'i');
      return regex.test(normalizedText);
    });

    if (isMatched) {
      foundSkills.push({
        name: skillObj.name,
        category: skillObj.category,
        inProjectContext: (normalizedText.includes('project') || normalizedText.includes('built') || normalizedText.includes('developed'))
      });
    }
  });

  // Calculate rough metrics
  const words = text.trim().split(/\s+/).length;
  const projectMatches = (normalizedText.match(/project|developed|built|created|implemented/g) || []).length;

  return {
    extractedSkills: foundSkills,
    wordCount: words,
    projectCount: Math.max(1, Math.min(projectMatches, 8)),
    rawText: text
  };
}
