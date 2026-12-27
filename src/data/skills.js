// "icon" is a key of components/TechIcon.jsx. "used" says where the skill was really used.
export const skillGroups = [
  {
    title: 'Programming languages',
    text: 'Python is my main language.',
    items: [
      { name: 'Python', icon: 'python', used: 'Seven of my projects, NPTEL Elite certificate' },
      { name: 'Java', icon: 'java', used: 'Fundamentals and object-oriented programming' },
      { name: 'C and C++', icon: 'cplusplus', used: 'Saylor CS107, 92.5%' },
      { name: 'JavaScript', icon: 'javascript', used: 'Web pages of my Python apps' },
      { name: 'TypeScript', icon: 'typescript', used: 'OpportUnity, TeamFlow' },
    ],
  },
  {
    title: 'AI and machine learning',
    text: 'Classification, recommendation and computer vision, from data preparation to evaluation.',
    items: [
      { name: 'scikit-learn', icon: 'scikitlearn', used: 'Diabetes, disease and movie projects' },
      { name: 'PyTorch', icon: 'pytorch', used: 'Deepfake detection models' },
      { name: 'OpenCV', icon: 'opencv', used: 'Face detection, video frames' },
      { name: 'NumPy', icon: 'numpy', used: 'Features and model inputs' },
      { name: 'Pandas', icon: 'pandas', used: 'Cleaning and exploring datasets' },
      { name: 'Model evaluation', icon: 'chart', used: 'Cross-validation, ROC-AUC, recall' },
    ],
  },
  {
    title: 'Web development',
    text: 'Interfaces that work on a phone and by keyboard, and the APIs behind them.',
    items: [
      { name: 'React', icon: 'react', used: 'Deepfake Detection, OpportUnity, TeamFlow' },
      { name: 'HTML5', icon: 'html5', used: 'Every web project' },
      { name: 'CSS3', icon: 'css', used: 'Responsive layouts, dark and light themes' },
      { name: 'Node.js', icon: 'nodejs', used: 'TeamFlow API with Express' },
      { name: 'FastAPI', icon: 'fastapi', used: 'Five Python back ends' },
      { name: 'Flask', icon: 'flask', used: 'Diabetes Prediction' },
    ],
  },
  {
    title: 'Databases',
    text: 'Tables, keys and queries, and keeping user data apart.',
    items: [
      { name: 'SQL', icon: 'database', used: 'Database Management Systems course' },
      { name: 'PostgreSQL', icon: 'postgresql', used: 'TeamFlow, Deepfake Detection' },
      { name: 'SQLite', icon: 'sqlite', used: 'Movies, StudBot, Diabetes' },
    ],
  },
  {
    title: 'Development tools',
    text: 'What I work with every day.',
    items: [
      { name: 'Git', icon: 'git', used: 'Version history of each project' },
      { name: 'GitHub', icon: 'github', used: 'Code, and tests after each change' },
      { name: 'VS Code', icon: 'code', used: 'Main editor' },
      { name: 'Jupyter Notebook', icon: 'jupyter', used: 'First versions of my ML projects' },
      { name: 'Google Colab', icon: 'colab', used: 'Notebooks in the cloud' },
    ],
  },
]

export const coursework = [
  'Data Structures and Algorithms',
  'Database Management Systems',
  'Operating Systems',
  'Object-Oriented Programming',
  'Discrete Mathematics',
  'Probability and Statistics',
]
