export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export const backgroundData = {
  label: '05 / BACKGROUND',
  heading: 'Learning never stops.',
  educationTitle: 'Education',
  achievementsTitle: 'Achievement',
  education: [
    {
      id: 'bca',
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Shri Ramswaroop Memorial University',
      period: '2024–2027',
      status: 'Pursuing',
    },
    {
      id: 'class-12',
      degree: 'Class XII — Science',
      institution: 'Shri Vinayak Academy International Senior Secondary School',
      period: '2024',
    },
    {
      id: 'class-10',
      degree: 'Class X',
      institution: 'Shri Vinayak Academy International Senior Secondary School',
      period: '2022',
    },
  ] satisfies EducationItem[],
  achievements: [
    {
      id: 'fourfold-code-quest',
      title: 'The Fourfold Code Quest',
      issuer: 'IEEE Student Chapter',
      date: 'October 2024',
      description:
        'Participated in a university-level coding competition involving multiple programming technologies and problem-solving challenges.',
    },
  ] satisfies AchievementItem[],
};
