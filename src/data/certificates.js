// "file" is the name in public/certificates (PDF) and public/images/certificates (preview).
export const certificateGroups = [
  {
    title: 'Graded courses',
    items: [
      { file: 'nptel-python', title: 'The Joy of Computing using Python', issuer: 'NPTEL, IIT Madras', date: 'Jul to Oct 2026', result: 'Elite, 85%', size: [1400, 990] },
      { file: 'saylor-ai', title: 'CS205: Building with Artificial Intelligence', issuer: 'Saylor University', date: 'Jul 2026', result: '96.08%', size: [1400, 1084] },
      { file: 'saylor-os', title: 'CS401: Operating Systems', issuer: 'Saylor University', date: 'Jul 2026', result: '94%', size: [1400, 1084] },
      { file: 'saylor-cpp', title: 'CS107: C++ Programming', issuer: 'Saylor University', date: 'Jul 2026', result: '92.5%', size: [1400, 1084] },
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
    title: 'Short courses',
    folded: true,
    items: [
      { file: 'hp-ai', title: 'AI for Beginners', issuer: 'HP LIFE', date: 'Jul 2026', size: [1400, 989] },
      { file: 'hp-critical-thinking', title: 'Critical Thinking in the AI Era', issuer: 'HP LIFE', date: 'Jul 2026', size: [1400, 989] },
      { file: 'codechef-learn-python', title: 'Learn Python Programming', issuer: 'CodeChef', date: 'Jun 2026', size: [1400, 958] },
      { file: 'codechef-practice-python', title: 'Practice Python', issuer: 'CodeChef', date: 'Jun 2026', size: [1400, 957] },
      { title: 'Java (Basic)', issuer: 'HackerRank' },
    ],
  },
]

export const badge = { title: '1,000 problems solved on CodeChef', text: 'Problem Solver Diamond badge, after Silver at 250 and Gold at 500.' }
