// The level is a plain statement of how each skill is used today, not a score.
export const levels = [
  ['use', 'Use in projects'],
  ['practise', 'Practising'],
  ['next', 'Learning next'],
]

export const skills = [
  { group: 'Frontend', use: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Vite', 'Tailwind CSS'],
    note: 'The projects I have built use these.' },
  { group: 'Backend', practise: ['Node.js', 'Express.js', 'Python'], next: ['Django', 'Django REST Framework'],
    note: 'The server for My Clothing is my first full backend.' },
  { group: 'Database', practise: ['MongoDB'], next: ['PostgreSQL', 'SQLite'],
    note: 'MongoDB stores the products, orders and accounts of My Clothing.' },
  { group: 'Tools', use: ['Git', 'GitHub', 'VS Code', 'Figma'], practise: ['Postman'],
    note: 'The BusSathi screens are designed in Figma.' },
  { group: 'AI', use: ['AI-assisted development'], next: ['AI fundamentals', 'AI application development', 'Automation'],
    note: 'I use AI tools while coding, and want to learn how to build with them.' },
]

export const learningNow = [
  ['Backend development', 'Express, MongoDB and the rules a real shop needs on its server.'],
  ['Python', 'Practice now, as the way into Django.'],
  ['AI in web apps', 'Finding out where it helps people and where it does not.'],
]
