// Title and description of every address. The app and scripts/pages.js both read this list.
import { projects } from './projects.js'

export const pages = [
  { path: '/', title: 'Samir Thapa, full-stack web apps from Nepal', description: 'Samir Thapa is a BCA student in Nepal who builds web apps with React, Node.js and MongoDB. Open to internships.' },
  { path: '/about', title: 'About | Samir Thapa', description: 'How Samir Thapa started coding, studies computer applications and plans to work.' },
  { path: '/skills', title: 'Skills | Samir Thapa', description: 'The tools Samir Thapa uses in projects, those in practice and those to learn next.' },
  { path: '/projects', title: 'Projects | Samir Thapa', description: 'A multi-vendor marketplace, React practice projects and concepts by Samir Thapa.' },
  { path: '/journey', title: 'Journey | Samir Thapa', description: 'Samir Thapa’s path from first layouts to a full-stack marketplace, and what comes next.' },
  { path: '/resume', title: 'Resume | Samir Thapa', description: 'Education, skills and projects of Samir Thapa, with a PDF to download.' },
  { path: '/contact', title: 'Contact | Samir Thapa', description: 'Write to Samir Thapa about an internship, a project or a question.' },
  ...projects.map((p) => ({ path: `/projects/${p.slug}`, title: `${p.name}, ${p.kind.toLowerCase()} | Samir Thapa`, description: p.summary })),
]
export const notFound = { path: '', title: 'Page not found | Samir Thapa', description: 'This page does not exist.' }
export const findPage = (path) => pages.find((p) => p.path === (path.replace(/\/+$/, '') || '/')) || notFound
