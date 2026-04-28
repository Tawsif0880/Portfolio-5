export const projects = [
  {
    id: 'quickfix-featured',
    type: 'Featured Project',
    title: 'QuickFix Service Marketplace',
    description:
      'A React and SQLite platform connecting service providers with customers through an efficient request flow and improved user experience.',
    tags: ['React', 'JavaScript', 'SQLite', 'Marketplace UX'],
    featured: true,
  },
  {
    id: 'portfolio',
    type: 'Web Application',
    title: 'Portfolio Experience',
    description:
      'A responsive portfolio showcasing projects, skills, and contact flows with React state management.',
    tags: ['React', 'UX', 'Responsive UI'],
    featured: true,
  },
  {
    id: 'godown',
    type: 'Systems Project',
    title: 'Godown Management System',
    description:
      'A C-based inventory system for stock tracking, parts categorization, supplier records, and sales logging.',
    tags: ['C', 'File Handling', 'Inventory'],
    featured: false,
  },
  {
    id: 'theatre',
    type: 'OOP Project',
    title: 'Movie Theatre Management System',
    description:
      'A Java platform handling ticket booking, seat selection, and showtime management using OOP design.',
    tags: ['Java', 'OOP', 'Scheduling'],
    featured: false,
  },
]

export const projectSeed = {
  type: 'New Project',
  title: 'New Project',
  description:
    'Describe your project impact, stack, and contribution details.',
  tags: ['React'],
  featured: false,
}
