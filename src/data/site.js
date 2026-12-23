// Edit this file to update the site. Empty strings show as placeholders.
export const profile = {
  name: 'Samir Thapa',
  email: import.meta.env.VITE_CONTACT_EMAIL || '', // set in .env.local and in Vercel
  github: 'https://github.com/thapasamir1129-svg',
  linkedin: import.meta.env.VITE_LINKEDIN_URL || '', // set in .env.local and in Vercel
  photo: '/samir.webp',
  cv: '',       // put your CV in /public, e.g. '/Samir-Thapa-CV.pdf'
}

export const roles = ['Full-Stack Developer', 'React Developer', 'Backend Enthusiast', 'AI Explorer', 'BCA Student']

export const nav = [
  ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'],
  ['learning', 'Learning'], ['education', 'Education'], ['contact', 'Contact'],
]

// level: 3 = used in practice, 2 = academic, 1 = learning
const s = (name, level = 3) => ({ name, level })
export const skills = {
  Frontend: [s('HTML'), s('CSS'), s('JavaScript'), s('React.js'), s('Tailwind CSS')],
  Backend: [s('Node.js'), s('Express.js'), s('Python'), s('Django', 1)],
  Database: [s('MongoDB'), s('MySQL')],
  Programming: [s('JavaScript'), s('Python'), s('Java', 2)],
  Tools: [s('Git'), s('GitHub'), s('VS Code'), s('Figma'), s('Vercel')],
  'AI & Emerging Tech': [s('Generative AI'), s('AI Tools'), s('Prompt Engineering'), s('AI Application Development', 1)],
}

export const projects = [
  {
    title: 'My Clothing Marketplace', kind: 'Multi-vendor e-commerce', hue: 220,
    overview: 'A modern clothing marketplace with separate customer and seller experiences.',
    problem: 'Gives clothing sellers one place to list products and shoppers one place to browse them.',
    features: ['Customer and seller functionality', 'Product management and categories', 'Discounts and shopping cart', 'Payment interface (UI only)'],
    tech: ['React', 'JavaScript', 'Tailwind CSS', 'React Router'],
    screenshot: '', github: '', live: '',
  },
  {
    title: 'Gloreya', kind: 'Clothing e-commerce', hue: 280,
    overview: 'An e-commerce clothing platform built around seller-managed listings.',
    problem: 'Lets sellers manage and publish their own products online.',
    features: ['Seller product management', 'Product publishing', 'Clothing storefront'],
    tech: [], screenshot: '', github: '', live: '',
  },
  {
    title: 'KrishiConnect Nepal', kind: 'AgriTech concept', hue: 150,
    overview: 'A digital agriculture concept connecting Nepalese farmers with companies, hotels and factories.',
    problem: 'Aims to improve distribution of farm produce and access to modern farming resources.',
    features: ['Farmer-to-business connections', 'Produce distribution', 'Access to farming resources'],
    tech: [], screenshot: '', github: '', live: '',
  },
  {
    title: 'BusSathi', kind: 'Transport platform concept', hue: 355,
    overview: 'A local and intercity bus transportation concept with passenger, driver and admin interfaces.',
    problem: 'Aims to cut long, uncertain waits for buses and make intercity reservations easier.',
    features: ['Passenger, driver and admin interfaces', 'Bus registration', 'Seat reservation'],
    tech: ['Figma prototype'], screenshot: '', github: '', live: '',
  },
  {
    title: 'ShopZone', kind: 'React practice app', hue: 30,
    overview: 'An e-commerce practice application for learning React through real features.',
    problem: 'Practises the core flows of an online store: state, products and user screens.',
    features: ['Product management', 'Cart and wishlist', 'Authentication interfaces', 'Seller dashboard'],
    tech: ['React', 'JavaScript'], screenshot: '', github: '', live: '',
  },
]

export const journey = [
  ['Python Development', 'Strengthening the language behind my backend and AI work.'],
  ['MERN Stack', 'Connecting MongoDB, Express, React and Node into complete applications.'],
  ['Advanced Backend Development', 'APIs, authentication, data modelling and structure.'],
  ['Artificial Intelligence', 'Understanding core ideas and what current tools can and cannot do.'],
  ['Machine Learning Fundamentals', 'Data, models and evaluation, from the basics up.'],
  ['AI-powered Application Development', 'Bringing AI features into practical web apps.'],
]

export const experience = [
  ['Code2', 'Practical web projects', 'Building e-commerce, transport and agriculture apps and concepts to learn by doing.'],
  ['Clapperboard', 'Video editing training', 'Video editing training at Ambition Guru.'],
  ['BrainCircuit', 'AI learning journey', 'Currently exploring generative AI, prompt engineering and AI-powered apps.'],
  ['Compass', 'Personal development', 'Exploring new technology and building the habit of continuous learning.'],
]
