export type SkillIconKey =
  | 'layout'
  | 'server'
  | 'database'
  | 'wrench'
  | 'store'
  | 'gauge';

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  icon: SkillIconKey;
  description: string;
  items: string[];
}

export const skillsData = {
  label: '04 / EXPERTISE',
  heading: 'Tools of my trade.',
  intro:
    'Technologies and disciplines I use across frontend engineering, backend systems, data storage and web performance.',
  groups: [
    {
      id: 'frontend',
      index: '01',
      title: 'Frontend',
      icon: 'layout',
      description: 'Accessible, responsive interfaces and component architecture.',
      items: [
        'HTML5',
        'CSS3',
        'JavaScript ES6+',
        'React.js',
        'TypeScript',
        'Tailwind CSS',
        'Bootstrap',
      ],
    },
    {
      id: 'backend',
      index: '02',
      title: 'Backend',
      icon: 'server',
      description: 'Application logic, structured APIs and secure access flows.',
      items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'],
    },
    {
      id: 'database',
      index: '03',
      title: 'Database',
      icon: 'database',
      description: 'Document and relational data modeling and querying.',
      items: ['MongoDB', 'SQL', 'PostgreSQL'],
    },
    {
      id: 'tools',
      index: '04',
      title: 'Tools & Infrastructure',
      icon: 'wrench',
      description: 'Day-to-day workflows, testing, containers and background queues.',
      items: [
        'Git',
        'GitHub',
        'VS Code',
        'Postman',
        'Vite',
        'Docker',
        'Redis',
        'BullMQ',
      ],
    },
    {
      id: 'cms',
      index: '05',
      title: 'CMS & E-commerce',
      icon: 'store',
      description: 'Content-driven sites and customized storefront experiences.',
      items: ['WordPress', 'Shopify'],
    },
    {
      id: 'seo',
      index: '06',
      title: 'SEO',
      icon: 'gauge',
      description: 'Search readiness, semantic markup and runtime performance.',
      items: [
        'Technical SEO',
        'On-Page SEO',
        'Core Web Vitals',
        'Performance Optimization',
      ],
    },
  ] satisfies SkillGroup[],
};
