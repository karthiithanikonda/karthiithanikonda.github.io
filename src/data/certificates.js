// "file" is the name in public/certificates (PDF) and public/images/certificates (preview).
export const certificateGroups = [
  {
    title: 'Courses',
    items: [
      { file: 'nptel-python', title: 'The Joy of Computing using Python', issuer: 'NPTEL, IIT Madras', date: 'Jul to Oct 2026', result: 'Elite, 85%', size: [1400, 990] },
      { file: 'saylor-ai', title: 'CS205: Building with Artificial Intelligence', issuer: 'Saylor University', date: 'Jul 2026', result: '96.08%', size: [1400, 1084] },
      { file: 'saylor-os', title: 'CS401: Operating Systems', issuer: 'Saylor University', date: 'Jul 2026', result: '94%', size: [1400, 1084] },
      { file: 'saylor-cpp', title: 'CS107: C++ Programming', issuer: 'Saylor University', date: 'Jul 2026', result: '92.5%', size: [1400, 1084] },
      { file: 'hp-ai', title: 'AI for Beginners', issuer: 'HP LIFE', date: 'Jul 2026', size: [1400, 989] },
      { file: 'hp-critical-thinking', title: 'Critical Thinking in the AI Era', issuer: 'HP LIFE', date: 'Jul 2026', size: [1400, 989] },
      { file: 'codechef-learn-python', title: 'Learn Python Programming', issuer: 'CodeChef', date: 'Jun 2026', size: [1400, 958] },
      { file: 'codechef-practice-python', title: 'Practice Python', issuer: 'CodeChef', date: 'Jun 2026', size: [1400, 957] },
      { title: 'Java (Basic)', issuer: 'HackerRank' },
    ],
  },
  {
    title: 'Job simulations on Forage',
    note: 'Virtual tasks designed by these companies. They are not employment.',
    items: [
      { file: 'forage-jpmorgan', title: 'Software Engineering', issuer: 'JPMorgan Chase', date: 'Jul 2026', detail: 'Kafka, H2 database and REST API integration', size: [1400, 989] },
      { file: 'forage-tata', title: 'GenAI Powered Data Analytics', issuer: 'Tata', date: 'Jul 2026', detail: 'Exploratory analysis and predicting delinquency', size: [1400, 989] },
      { file: 'forage-deloitte', title: 'Technology', issuer: 'Deloitte', date: 'Jul 2026', detail: 'Coding and development tasks', size: [1400, 989] },
      { file: 'forage-vista', title: 'AI in Action', issuer: 'Vista', date: 'Jul 2026', detail: 'Prompt engineering for a professional workflow', size: [1400, 989] },
      { file: 'forage-ey', title: 'Technology Risk', issuer: 'EY', date: 'Jul 2026', detail: 'Basics of technology risk, probing questions', size: [1400, 989] },
      { file: 'forage-ewb', title: 'Globally Responsible Engineering', issuer: 'Engineers Without Borders UK', date: 'Jul 2026', detail: 'Inclusive approaches to engineering', size: [1400, 989] },
    ],
  },
  {
    title: 'AI internship and training, TopGrade Innovation',
    note: '10 July to 11 September 2026, "Master the Art of Artificial Intelligence".',
    items: [
      { file: 'topgrade-internship', title: 'Internship certificate', issuer: 'TopGrade Innovation', date: 'Sep 2026', size: [1400, 989] },
      { file: 'topgrade-recommendation', title: 'Letter of recommendation', issuer: 'TopGrade Innovation', date: 'Sep 2026', size: [989, 1400] },
      { file: 'topgrade-training', title: 'Training certificate', issuer: 'TopGrade Innovation', date: 'Sep 2026', size: [1400, 989] },
    ],
  },
]

export const achievements = [
  { title: '1,000 problems on CodeChef', text: 'Problem Solver Diamond badge, after Silver at 250 and Gold at 500.', badge: true },
  { title: 'VIT-AP 24-hour hackathon', text: 'Developed the first AI disease prediction system.' },
  { title: 'Deploy IT mini hackathon', text: 'Built the first version of OpportUnity in 8 hours.' },
]
