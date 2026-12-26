export type ProjectPreviewKind = 'flowpilot' | 'rastramanthan' | 'seekhsetu';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  tagline?: string;
  description: string;
  contribution: string;
  highlights: string[];
  stack: string[];
  previewKind: ProjectPreviewKind;
  /** Optional real screenshot path (e.g. '/images/flowpilot.jpg'). */
  screenshotUrl?: string;
  screenshotAlt?: string;
  liveUrl: string | null;
  githubUrl: string | null;
}

export const projectsData = {
  label: '03 / Selected Work',
  heading: "Things I've built.",
  intro:
    'A focused selection of full-stack applications spanning workflow automation, digital publishing and structured learning.',
  items: [
    {
      id: 'seekhsetu',
      number: '01',
      title: 'SeekhSetu',
      category: 'EdTech / Learning Platform',
      tagline: 'Learn Today, Lead Tomorrow.',
      description:
        'An interactive learning and interview preparation platform designed to help aspiring developers structure their learning and track their progress.',
      contribution:
        'Crafted the frontend learning experience with a structured 30-day roadmap, coding challenges, MCQs, 3D active-recall flashcards, revision scheduling, focus timer, Recharts analytics and LocalStorage persistence.',
      highlights: [
        'Structured 30-day learning roadmap.',
        'Coding challenges and MCQs.',
        'Interactive flashcards.',
        'Revision management.',
        'Focus timer.',
        'Progress analytics.',
      ],
      stack: [
        'React 19',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Framer Motion',
        'Recharts',
        'LocalStorage',
      ],
      previewKind: 'seekhsetu',
      screenshotUrl: '/images/seekhsetu-showcase.jpg',
      screenshotAlt: 'SeekhSetu placement and interview preparation platform interface preview',
      liveUrl: 'https://seekhsetu-h7j4.onrender.com/',
      githubUrl: 'https://github.com/shobhit-736d/SeekhSetu',
    },
    {
      id: 'rastramanthan',
      number: '02',
      title: 'RastraManthan',
      category: 'Digital Media / Full Stack',
      description:
        'A bilingual digital news publishing platform built to manage Hindi and English editorial content, publishing workflows and media.',
      contribution:
        'Designed and implemented the bilingual CMS, role-based access control with JWT, TipTap rich-text authoring, Cloudinary media pipelines, YouTube video integration and SEO-friendly sitemap generation.',
      highlights: [
        'Hindi and English publishing.',
        'Editorial content management system.',
        'Role-based access control.',
        'Rich-text editing.',
        'Media management.',
        'SEO-friendly publishing and sitemaps.',
      ],
      stack: [
        'React 18',
        'Vite',
        'Tailwind CSS',
        'Node.js',
        'Express',
        'MongoDB',
        'Mongoose',
        'JWT',
        'TipTap',
        'Cloudinary',
        'YouTube Data API',
      ],
      previewKind: 'rastramanthan',
      screenshotUrl: '/images/rastramanthan-showcase.jpg',
      screenshotAlt: 'RastraManthan bilingual Hindi and English digital news publishing platform preview',
      liveUrl: 'https://rastramanthan.onrender.com/',
      githubUrl: 'https://github.com/shobhit-736d/RastraManthan',
    },
    {
      id: 'flowpilot',
      number: '03',
      title: 'FlowPilot',
      category: 'AI / Workflow Automation',
      description:
        'An AI-powered visual workflow automation platform designed to simplify complex processes through a node-based builder and intelligent automation.',
      contribution:
        'Full-stack architecture spanning the React Flow node canvas, workflow execution engine, multi-provider AI integration, Redis/BullMQ background processing and real-time updates via Socket.IO.',
      highlights: [
        'Visual workflow builder.',
        'Workflow execution engine.',
        'AI-powered workflow generation.',
        'Multi-provider AI integration.',
        'Secure credential management.',
        'Background job processing.',
      ],
      stack: [
        'React 18',
        'Vite',
        'TypeScript',
        'Tailwind CSS',
        'Node.js',
        'Express',
        'MongoDB',
        'Redis',
        'BullMQ',
        'Socket.IO',
        'React Flow',
        'JWT',
      ],
      previewKind: 'flowpilot',
      liveUrl: null,
      githubUrl: null,
    },
  ] satisfies ProjectItem[],
};
