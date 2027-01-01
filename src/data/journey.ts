export interface JourneyChapter {
  number: string;
  title: string;
  subtitle: string;
  section: string;
}

export const journeyChapters: JourneyChapter[] = [
  {
    number: '01',
    title: 'The Beginning',
    subtitle: 'Introduction',
    section: 'Hero and about',
  },
  {
    number: '02',
    title: 'Skills & Stack',
    subtitle: 'Engineering capabilities',
    section: 'Core technologies',
  },
  {
    number: '03',
    title: 'Techverse',
    subtitle: 'Interactive projects',
    section: 'All featured work',
  },
  {
    number: '04',
    title: 'The Destination',
    subtitle: 'Get in touch',
    section: 'Resume and contact',
  },
];
