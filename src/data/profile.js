// Personal details. Change them here and every page follows.
export const profile = {
  name: 'Karthik Thanikonda',
  initials: 'KT',
  role: 'AI/ML Enthusiast, Computer Science Undergraduate and Full-Stack Developer',
  roles: ['AI/ML Enthusiast', 'Computer Science Undergraduate', 'Full-Stack Developer'],
  headline: 'Building intelligent solutions through code, AI & innovation.',
  intro:
    "I'm a third-year Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning. My main project, Deepfake Detection, caught 94% of the fakes in a test with 3,216 clips it had never seen.",
  availability: 'Open to AI/ML and software internships',
  location: 'Guntur, Andhra Pradesh, India',
  email: 'karthikthanikonda1701@gmail.com',
  github: 'https://github.com/karthiithanikonda',
  linkedin: 'https://www.linkedin.com/in/karthik-thanikonda-b8b566412',
  resume: 'resume/Karthik_Thanikonda_Resume.pdf',
}

// "to" is a project page, "section" a part of the home page.
export const facts = [
  { value: '94%', label: 'of fakes caught by Deepfake Detection, with 4% false alarms', to: 'deepfake-detection' },
  { value: '2 months', label: 'AI internship program, with a letter of recommendation', section: 'experience' },
  { value: '8.59', label: 'CGPA in B.Tech CSE, AI & ML. Graduating in May 2028', section: 'education' },
  { value: '1,000', label: 'problems solved on CodeChef, Diamond badge', section: 'certifications' },
]

// The short version for recruiters. "copy" is the text behind the Copy button.
export const glance = {
  rows: [
    { t: 'Looking for', d: 'An internship in AI/ML, software engineering or full-stack development' },
    { t: 'Studying', d: 'Third year of B.Tech CSE (AI & ML) at RVR & JC College of Engineering, graduating in May 2028' },
    { t: 'Works with', d: 'Python, PyTorch, scikit-learn, FastAPI, React, TypeScript and PostgreSQL' },
    { t: 'Based in', d: profile.location },
  ],
  see: [
    { t: 'Deepfake Detection', d: 'Test results, including the weak points', to: 'deepfake-detection' },
    { t: 'OpportUnity', d: 'A live app with a 28-second demo', to: 'opportunity' },
  ],
  copy: `${profile.name}
Third-year B.Tech student, Computer Science and Engineering (AI & ML), RVR & JC College of Engineering, Guntur. CGPA 8.59, graduating in May 2028.
Looking for an internship in AI/ML, software engineering or full-stack development.
Works with Python, PyTorch, scikit-learn, FastAPI, React, TypeScript and PostgreSQL.
Main project: Deepfake Detection, which caught 94% of the fakes in a test with 3,216 clips.
Portfolio: https://karthiithanikonda.github.io/
LinkedIn: ${profile.linkedin}
Email: ${profile.email}`,
}

export const about = {
  lead: 'I learn best by building something, testing it honestly and finding out where it fails.',
  paragraphs: [
    'I study Computer Science and Engineering with a specialization in AI and Machine Learning at RVR & JC College of Engineering in Guntur. Data structures, operating systems, databases and probability give me the base. Projects are where I put it to use.',
    'My main interest is machine learning that people can question: models that show why they decided and are open about where they fail. A score that looks perfect needs an explanation before I trust it.',
    'I also build the software around a model: a Python or Node.js back end, a database, a React interface and automatic tests. I use AI coding tools in that work, and each project page says where.',
  ],
  lookingFor: {
    title: 'What I am looking for',
    text: 'An internship in AI/ML, software engineering or full-stack development, where I can work on real problems and learn from experienced engineers.',
  },
}
