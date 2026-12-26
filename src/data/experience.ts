export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  /** Populate only once employment dates are verified. */
  period?: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export const experienceData = {
  label: '02 / Experience',
  heading: "Where I've worked.",
  items: [
    {
      id: 'shaac',
      role: 'Web Developer',
      company: 'SHAAC',
      location: 'Lucknow, Uttar Pradesh',
      summary:
        'Built and maintained responsive client websites, translating design systems into clean frontend implementations with a strong focus on search visibility and performance.',
      responsibilities: [
        'Developed responsive websites using HTML5, CSS3, JavaScript and Bootstrap.',
        'Customized WordPress and Shopify websites according to client requirements.',
        'Worked on technical SEO, on-page SEO and Core Web Vitals.',
        'Converted Figma designs into responsive website interfaces.',
        'Resolved bugs and implemented website improvements in collaboration with teams.',
      ],
      technologies: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'Bootstrap',
        'WordPress',
        'Shopify',
        'Technical SEO',
        'Core Web Vitals',
      ],
    },
    {
      id: 'digicoders',
      role: 'MERN Stack Developer',
      company: 'DigiCoders',
      location: 'Lucknow, Uttar Pradesh',
      summary:
        'Engineered end-to-end full-stack web applications using the MERN stack, connecting structured MongoDB data models and REST APIs with modular React interfaces.',
      responsibilities: [
        'Developed full-stack applications using MongoDB, Express.js, React.js and Node.js.',
        'Built REST APIs and integrated them with reusable React components.',
        'Implemented authentication and CRUD operations.',
        'Managed MongoDB databases.',
        'Participated in debugging, testing and deployment support.',
      ],
      technologies: [
        'MongoDB',
        'Express.js',
        'React.js',
        'Node.js',
        'REST APIs',
        'Authentication',
      ],
    },
  ] as ExperienceItem[],
};
