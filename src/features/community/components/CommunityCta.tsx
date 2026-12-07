import Link from 'next/link';
import { IconTile } from '@/components/icons/Icon';
import JoinGroupButton from './JoinGroupButton';
import { communityGroup, type CommunityGroupId } from '@/config/community';

const UNDERGRAD = /undergrad|final.year|beginner|first.project|dissertation/i;
const PUBLISHING = /publish|journal|co-?author|collaborat/i;

/** Picks the group whose members an article's readers are most likely to be. */
export function groupForArticle(tags: string[] | null | undefined, slug = ''): CommunityGroupId {
  const text = [...(tags ?? []), slug].join(' ');
  if (PUBLISHING.test(text)) return 'publishing';
  if (UNDERGRAD.test(text) && !/master|phd|doctoral|postgrad/i.test(text)) return 'undergraduate';
  return 'postgraduate';
}

const HEADLINES: Record<CommunityGroupId, string> = {
  undergraduate: 'Working on your final-year project?',
  postgraduate: 'Stuck on your thesis or methodology?',
  publishing: 'Looking for a co-author or ready to publish?',
};

/** Invites readers of research articles to the matching Cee Researchers Hub group. */
export default function CommunityCta({ group, placement }: { group: CommunityGroupId; placement: string }) {
  const info = communityGroup(group);
  if (!info) return null;

  return (
    <aside className="my-12 flex flex-col gap-5 rounded-2xl border border-gold/25 bg-gold/5 p-6 sm:flex-row sm:items-center sm:p-8" aria-label="Cee Researchers Hub community">
      <IconTile name="chat" size={52} />
      <div className="flex-1">
        <p className="font-space text-lg font-bold text-text-primary">{HEADLINES[group]}</p>
        <p className="mt-1 text-text-muted">
          Ask questions and get peer feedback in the free {info.name} on WhatsApp.{' '}
          <Link href={group === 'publishing' ? '/researchers-hub/publishing-collaboration' : `/researchers-hub#${group}`} className="text-gold underline">
            How it works
          </Link>
        </p>
      </div>
      <JoinGroupButton group={group} label="Join free" placement={placement} className="shrink-0" />
    </aside>
  );
}
