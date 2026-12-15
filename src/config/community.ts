/**
 * Cee Researchers Hub: one WhatsApp Community with three groups.
 *
 * Pages link to /join/<id>, which redirects to the invite. To change an invite link
 * (after a reset, or when a group fills up), edit `inviteUrl` here only.
 */

export const COMMUNITY_NAME = 'Cee Researchers Hub';
export const COMMUNITY_URL = 'https://ceewriting.com/researchers-hub';
export const PUBLISHING_PAGE_URL = 'https://ceewriting.com/researchers-hub/publishing-collaboration';

export type CommunityGroupId = 'undergraduate' | 'postgraduate' | 'publishing';

export interface CommunityGroup {
  id: CommunityGroupId;
  name: string;
  shortName: string;
  audience: string;
  summary: string;
  canDo: string[];
  inviteUrl: string;
  joinPath: string;
}

export const COMMUNITY_RULES = [
  'Stay on topic: research, methods, writing and publishing.',
  'No free adverts, external links or self-promotion. Journals, publishers and service providers need our approval and a paid advert slot before they post.',
  'Spam means immediate removal, with no warning. That includes unapproved adverts, forwarded chain messages and unsolicited private messages to members.',
  'No dumping work for others to do. Ask questions, share drafts for feedback, and help others in return.',
  'Be respectful. Everyone here is at a different stage and working towards something.',
];

/** Opening line for publishers and providers asking about a paid advert. */
export const ADVERT_ENQUIRY_MESSAGE =
  "Hi Cee Writing, I'd like to ask about a paid advert in the Cee Researchers Hub. My organisation, website and what I want to advertise: ";

export const ADVERT_FAQ = {
  question: 'Can I advertise my journal, publishing company or service in the groups?',
  answer:
    'Only as a paid advert that we approve first. Message us with your organisation, website and what you want to advertise, and we will check it and send you the price. We post approved adverts ourselves and label them as adverts. Anyone who posts an advert without approval is removed.',
};

export const COMMUNITY_GROUPS: CommunityGroup[] = [
  {
    id: 'undergraduate',
    name: 'Undergraduate Research Group',
    shortName: 'Undergraduate',
    audience: 'Undergraduate students working on, or about to start, a final-year project or dissertation.',
    summary: 'Get unstuck on your final-year project: choosing a topic, writing chapters one to five, collecting data and preparing for your defence.',
    canDo: [
      'Ask about topics, research problems and objectives',
      'Get help understanding methodology and data analysis',
      'Share chapters for peer feedback',
      'Prepare for your project defence with others at the same stage',
    ],
    inviteUrl: 'https://chat.whatsapp.com/I4xj5pjPmZeH15loI4QfWW',
    joinPath: '/join/undergraduate',
  },
  {
    id: 'postgraduate',
    name: 'Postgraduate Research Group',
    shortName: 'Postgraduate',
    audience: 'Masters and PhD students doing serious research.',
    summary: 'Bring the questions that keep you up at night: proposals, research gaps, theoretical frameworks, methodology that does not add up, and defence preparation.',
    canDo: [
      'Ask about frameworks, research gaps and methodology',
      'Get feedback from peers at a similar stage',
      'Find research connections and collaborators',
      'Get referrals to professional editing and writing support',
    ],
    inviteUrl: 'https://chat.whatsapp.com/JKL7VjMgDY5FMSXj6DqPmg',
    joinPath: '/join/postgraduate',
  },
  {
    id: 'publishing',
    name: 'Publishing & Co-Authors Group',
    shortName: 'Publishing & Co-Authors',
    audience: 'Researchers who want to publish, and anyone looking for a co-author with a particular skill.',
    summary: 'Find collaborators for a paper, offer your skills to someone else\'s project, and talk through journal choice and the publishing process.',
    canDo: [
      'Post a collaboration request with the skill you need',
      'Offer your expertise, such as statistics, qualitative coding or literature reviews',
      'Discuss journal selection and how to avoid predatory journals',
      'Share calls for papers and conference deadlines that you do not earn from',
    ],
    inviteUrl: 'https://chat.whatsapp.com/GBjeNaWf0LH7xRf6b2cxY4',
    joinPath: '/join/publishing',
  },
];

export function communityGroup(id: string): CommunityGroup | undefined {
  return COMMUNITY_GROUPS.find((group) => group.id === id);
}
