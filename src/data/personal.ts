export interface SocialLink {
  label: string;
  href: string;
  external: boolean;
  /** Note surfaced only in data/comments when a URL needs verification before launch */
  note?: string;
}

export interface InfoItem {
  label: string;
  value: string;
}

export interface PersonalData {
  name: string;
  displayName: string;
  initials: string;
  role: string;
  introLabel: string;
  heroHeadline: string;
  heroHeadlineItalic: string;
  heroSubheading: string;
  specialization: string[];
  tickerStrip: string[];
  /**
   * Optional real portrait image path (e.g. '/images/shobhit.webp').
   * Leave empty string to display the editorial typographic 'SY' monogram composition.
   */
  portraitUrl: string;
  portraitAlt: string;
  availability: {
    /** Set to true only when actively open for roles/freelance */
    show: boolean;
    active: boolean;
    label: string;
  };
  resumeUrl: string;
  resumeFileName: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  socials: SocialLink[];
  about: {
    label: string;
    heading: string;
    paragraphs: string[];
    infoPanel: InfoItem[];
    careAboutTitle: string;
    careAbout: string[];
  };
  contact: {
    label: string;
    heading: string;
    description: string;
  };
  footerTagline: string;
}

const envAvailabilityText = import.meta.env.VITE_AVAILABILITY_TEXT?.trim();
const envAvailabilityActive = import.meta.env.VITE_AVAILABILITY_ACTIVE;

export const personal: PersonalData = {
  name: 'Shobhit Yadav',
  displayName: 'SHOBHIT YADAV',
  initials: 'SY',
  role: 'Full Stack / MERN Stack Developer',
  introLabel: "HELLO, I'M SHOBHIT YADAV",
  heroHeadline: 'Building thoughtful digital experiences through',
  heroHeadlineItalic: 'code and creativity.',
  heroSubheading:
    "I'm a Full Stack Developer focused on building responsive web applications, scalable backend systems and meaningful digital experiences.",
  specialization: ['React.js', 'Node.js', 'MongoDB', 'TypeScript'],
  tickerStrip: [
    'FULL STACK DEVELOPMENT',
    'PRODUCT THINKING',
    'CLEAN CODE',
    'USER EXPERIENCE',
  ],
  portraitUrl: '/images/shobhit-portrait.jpg',
  portraitAlt: 'Shobhit Yadav, Full Stack Developer',
  availability: {
    show: Boolean(envAvailabilityText),
    active: envAvailabilityActive === 'true',
    label: envAvailabilityText || '',
  },
  resumeUrl: '/Shobhit_Yadav_Resume.pdf',
  resumeFileName: 'Shobhit_Yadav_Resume.pdf',
  email: 'shobhit736d@gmail.com',
  phone: '+91 9519762850',
  phoneHref: 'tel:+919519762850',
  location: 'Uttar Pradesh, India',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/shobhit-736d',
      external: true,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/shobhityadav-736d',
      external: true,
      note: 'Verify this LinkedIn handle before publishing, as older material lists a different profile URL.',
    },
    {
      label: 'Email',
      href: 'mailto:shobhit736d@gmail.com',
      external: false,
    },
  ],
  about: {
    label: '01 / ABOUT',
    heading: 'A little about me.',
    paragraphs: [
      "I'm Shobhit Yadav, a Full Stack Developer who enjoys turning ideas into practical, well-crafted digital products.",
      'My work spans frontend development, backend engineering and modern web technologies. I enjoy building applications that balance functionality, performance and user experience.',
      'From designing responsive interfaces to developing secure REST APIs and managing databases, I like understanding the complete picture behind a product.',
      "I'm continuously learning, experimenting with new technologies and improving the way I approach software development.",
    ],
    infoPanel: [
      { label: 'Location', value: 'Uttar Pradesh, India' },
      { label: 'Education', value: 'BCA, 2024–2027' },
      { label: 'Primary Focus', value: 'Full Stack Development' },
      { label: 'Interests', value: 'System Design, UI/UX, AI Integration' },
    ],
    careAboutTitle: 'What I care about',
    careAbout: [
      'Clean and maintainable code',
      'Thoughtful user experiences',
      'Performance and accessibility',
      'Continuous learning',
      'Practical problem solving',
    ],
  },
  contact: {
    label: '06 / CONTACT',
    heading: 'Have something in mind?',
    description:
      "Whether you're looking to collaborate, build a product or discuss an opportunity, I'd be happy to hear from you.",
  },
  footerTagline: 'Designed with intention. Built with code.',
};

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'expertise', label: 'Expertise', href: '#expertise' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];
