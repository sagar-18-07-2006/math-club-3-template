export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Events', path: '/events' },
  { label: 'Problems', path: '/problems' },
  { label: 'Magazine', path: '/magazine' },
  { label: 'Achievements', path: '/achievements' },
  { label: 'Team', path: '/team' },
  { label: 'Developers', path: '/developers' },
  { label: 'Blog', path: '/blog' }
];

export const stats = [
  { value: '53+', label: 'Active Members' },
  { value: '5', label: 'Completed Events' },
  { value: '2', label: 'Upcoming Events' },
  { value: '∞', label: 'Ideas in Motion' }
];

export const events = [
  { title: 'Technical Session on Problem Solving', type: 'upcoming', date: 'Upcoming', tag: 'Problem Solving', description: 'A guided session on mathematical thinking, patterns, and contest-style reasoning.' },
  { title: 'Mathematics Day Celebration', type: 'upcoming', date: 'Upcoming', tag: 'Celebration', description: 'A campus celebration featuring puzzles, short talks, math games, and creative activities.' },
  { title: 'Mathematical Problem Solving Orientation', type: 'completed', date: 'Completed', tag: 'Orientation', description: 'Introduced new members to proof writing, problem solving, and weekly problem culture.' },
  { title: 'Number Theory Circle', type: 'completed', date: 'Completed', tag: 'Number Theory', description: 'Explored divisibility, modular arithmetic, primes, and elegant olympiad-style ideas.' },
  { title: 'Mathematics Day Celebration', type: 'completed', date: 'Completed', tag: 'Campus Event', description: 'A lively celebration of mathematical curiosity through interactive activities.' },
  { title: 'Weekly Problem Discussion Meet', type: 'completed', date: 'Completed', tag: 'Discussion', description: 'A collaborative discussion around weekly problems and multiple solution techniques.' },
  { title: 'Logic and Puzzles Evening', type: 'completed', date: 'Completed', tag: 'Logic', description: 'A relaxed puzzle evening designed to improve reasoning and creative thinking.' }
];

export const problems = [
  { title: 'Prime Paths on a Grid', topic: 'Number Theory', difficulty: 'Medium', status: 'Open', solvers: 18, description: 'Count paths where each turn respects a prime-indexed condition.' },
  { title: 'Handshake Orbit', topic: 'Combinatorics', difficulty: 'Easy', status: 'Open', solvers: 31, description: 'Find stable pairings under rotational symmetry.' },
  { title: 'Polynomial Mirror', topic: 'Algebra', difficulty: 'Hard', status: 'Review', solvers: 9, description: 'Analyze roots under a symmetric transformation.' },
  { title: 'Triangle Fold', topic: 'Geometry', difficulty: 'Medium', status: 'Solved', solvers: 24, description: 'Use angle chasing after a non-standard fold.' },
  { title: 'Random Walk Return', topic: 'Probability', difficulty: 'Medium', status: 'Open', solvers: 15, description: 'Estimate return conditions for a discrete random walk.' },
  { title: 'Truth Table Maze', topic: 'Logic', difficulty: 'Easy', status: 'Solved', solvers: 42, description: 'Escape a maze by satisfying logical gates.' }
];

export const leaderboard = [
  { rank: 1, name: 'Aarav Sharma', points: 980, solved: 41, team: 'Core Team' },
  { rank: 2, name: 'Sagar Maheshwari', points: 940, solved: 39, team: 'Developers' },
  { rank: 3, name: 'Vaishali Pawar', points: 890, solved: 35, team: 'Content Team' },
  { rank: 4, name: 'Naveen Mittal', points: 830, solved: 32, team: 'Event Team' },
  { rank: 5, name: 'Lakshay Sharma', points: 780, solved: 29, team: 'Design Team' },
  { rank: 6, name: 'Ananya Verma', points: 720, solved: 25, team: 'Core Team' }
];

export const teams = [
  { id: 'developers', title: 'Developers', count: 4, icon: '⌘', href: '/team/developers', description: 'Frontend, architecture, routing, deployment, and digital experience.' },
  { id: 'core-team', title: 'Core Team', count: 8, icon: '∑', href: '/team/core-team', description: 'Club planning, leadership, academic coordination, and long-term vision.' },
  { id: 'event-team', title: 'Event Team', count: 14, icon: '∮', href: '/team/event-team', description: 'Event planning, execution, logistics, and campus engagement.' },
  { id: 'design-team', title: 'Design Team', count: 10, icon: 'π', href: '/team/design-team', description: 'Posters, visual identity, social media assets, and creative presentation.' },
  { id: 'content-team', title: 'Content Team', count: 17, icon: 'λ', href: '/team/content-team', description: 'Problems, blogs, magazine writing, reports, and documentation.' }
];

export const members = [
  { id: 1, team: 'developers', name: 'Sagar Maheshwari', role: 'Lead Developer', photo: '/assets/profile-placeholder.svg', bio: 'Led frontend architecture, routing, reusable sections, deployment fixes, and complete implementation.', linkedin: 'https://www.linkedin.com/in/comedyfaceless', github: 'https://github.com/comedyfaceless', email: 'comedyfaceless@gmail.com' },
  { id: 2, team: 'developers', name: 'Developer 2', role: 'Frontend Contributor', photo: '/assets/profile-placeholder.svg', bio: 'Worked on reusable components, content sections, responsive cards, and layout testing.', linkedin: 'https://www.linkedin.com/in/developer-2', github: 'https://github.com/developer-2', email: 'developer2@gmail.com' },
  { id: 3, team: 'developers', name: 'Developer 3', role: 'UI Contributor', photo: '/assets/profile-placeholder.svg', bio: 'Worked on visual polish, cards, spacing, typography, and asset organization.', linkedin: 'https://www.linkedin.com/in/developer-3', github: 'https://github.com/developer-3', email: 'developer3@gmail.com' },
  { id: 4, team: 'developers', name: 'Developer 4', role: 'Content Contributor', photo: '/assets/profile-placeholder.svg', bio: 'Managed club content, event information, responsiveness checks, and testing.', linkedin: 'https://www.linkedin.com/in/developer-4', github: 'https://github.com/developer-4', email: 'developer4@gmail.com' },
  { id: 5, team: 'core-team', name: 'Aarav Sharma', role: 'President', photo: '/assets/profile-placeholder.svg', bio: 'Coordinates club vision and academic initiatives.', linkedin: '#', email: 'core@example.com' },
  { id: 6, team: 'event-team', name: 'Naveen Mittal', role: 'Event Coordinator', photo: '/assets/profile-placeholder.svg', bio: 'Leads club event execution and logistics.', linkedin: '#', email: 'event@example.com' },
  { id: 7, team: 'design-team', name: 'Lakshay Sharma', role: 'Design Lead', photo: '/assets/profile-placeholder.svg', bio: 'Creates visual language for club activities.', linkedin: '#', email: 'design@example.com' },
  { id: 8, team: 'content-team', name: 'Vaishali Pawar', role: 'Content Lead', photo: '/assets/profile-placeholder.svg', bio: 'Curates problems, articles, reports, and magazine content.', linkedin: '#', email: 'content@example.com' }
];

export const magazines = [
  { title: 'Math Club Annual Magazine 2025', year: '2025', edition: 'First Edition', status: 'Published', description: 'A yearly collection of mathematical articles, puzzles, editorials, club activities, student writings, and event highlights.', highlights: ['Student articles', 'Puzzles', 'Event memories'] },
  { title: 'Math Club Annual Magazine 2026', year: '2026', edition: 'Upcoming Edition', status: 'In Progress', description: 'Upcoming annual magazine featuring club achievements, technical write-ups, event reports, and selected student submissions.', highlights: ['Technical write-ups', 'Club achievements', 'Selected submissions'] }
];

export const achievements = [
  { name: 'Sagar Maheshwari', role: 'Lead Developer', team: 'Developers', title: 'Led the Mathematics Club Website Development', year: '2026', category: 'Development', description: 'Designed and implemented a complete digital identity for the Mathematics Club.' },
  { name: 'Problem Solving Team', role: 'Club Initiative', team: 'Content Team', title: 'Weekly Problem Solving Initiative', year: '2026', category: 'Academic', description: 'Built a regular problem solving culture through curated weekly challenges.' },
  { name: 'Event Team', role: 'Organizers', team: 'Event Team', title: 'Organized Mathematics Events', year: '2026', category: 'Events', description: 'Planned and executed engaging campus-level mathematics activities.' },
  { name: 'Design Team', role: 'Creative Team', team: 'Design Team', title: 'Created Visual Identity for Club Activities', year: '2026', category: 'Design', description: 'Created posters, visual assets, and identity elements for club events.' }
];

export const blogs = [
  { title: 'Why Proof Writing Matters for Programmers', category: 'Proofs', date: 'Editorial', excerpt: 'Proof writing improves structure, correctness, and confidence in algorithmic thinking.' },
  { title: 'How to Approach Weekly Mathematics Problems', category: 'Problem Solving', date: 'Guide', excerpt: 'A practical method to break down difficult problems without giving up early.' },
  { title: 'Celebrating Mathematics Days on Campus', category: 'Club Life', date: 'Report', excerpt: 'How celebrations can turn abstract ideas into shared student experiences.' }
];
