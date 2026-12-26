import { SITE_URL } from './site';

/**
 * The people named on the site. Only facts the person has already published or confirmed.
 * Add a photo (in /public/images/team), qualifications and profiles as the owner confirms them.
 */
export type TeamMember = { id: string; name: string; role: string; bio: string; knowsAbout: string[]; photo?: string; profiles?: string[] };

export const TEAM: TeamMember[] = [
  {
    id: 'elijah-adeyeye-adegboyega',
    name: 'Elijah Adeyeye Adegboyega',
    role: 'Data analysis and statistics',
    bio: 'Writes our guides on statistics, SPSS, R and Python. Holds a B.Ed in Guidance and Counselling, has worked in data science for eight years, and also teaches cybersecurity.',
    knowsAbout: ['Statistics', 'Data analysis', 'SPSS', 'Python', 'Research methodology'],
  },
  {
    id: 'mercy-ogunwale',
    name: 'Mercy Ogunwale',
    role: 'Writing and review',
    bio: 'Writes for our Knowledge Hub and reviews guides for accuracy before they are published.',
    knowsAbout: ['Academic writing', 'Scholarship applications', 'Editing'],
  },
];

export const memberByName = (name: string) => TEAM.find((m) => m.name === name);
export const memberUrl = (m: TeamMember) => `${SITE_URL}/about#${m.id}`;

export function personJsonLd(m: TeamMember) {
  return {
    '@type': 'Person',
    '@id': memberUrl(m),
    name: m.name,
    url: memberUrl(m),
    jobTitle: m.role,
    description: m.bio,
    knowsAbout: m.knowsAbout,
    worksFor: { '@id': `${SITE_URL}/#organization` },
    ...(m.photo ? { image: `${SITE_URL}${m.photo}` } : {}),
    ...(m.profiles?.length ? { sameAs: m.profiles } : {}),
  };
}
