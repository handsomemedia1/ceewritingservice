'use client';

import Icon from '@/components/icons/Icon';
import { trackEvent } from '@/lib/analytics';
import type { CommunityGroupId } from '@/config/community';

interface JoinGroupButtonProps {
  group: CommunityGroupId;
  label: string;
  /** Where on the site the click came from, for the analytics event. */
  placement: string;
  variant?: 'primary' | 'secondary';
  className?: string;
}

/** Opens the group's invite through /join/<group> and records the click (only when analytics consent was given). */
export default function JoinGroupButton({ group, label, placement, variant = 'primary', className = '' }: JoinGroupButtonProps) {
  const styles =
    variant === 'primary'
      ? 'bg-gold text-bg-main hover:bg-gold-hover'
      : 'border border-gold/35 text-gold hover:border-gold';

  return (
    <a
      href={`/join/${group}`}
      target="_blank"
      rel="noopener noreferrer nofollow"
      onClick={() => trackEvent('community_join_click', { group, placement })}
      className={`inline-flex min-h-[48px] items-center justify-center gap-3 rounded-xl px-6 py-3 font-space text-sm font-bold uppercase tracking-wider transition ${styles} ${className}`}
    >
      {label}
      <Icon name="arrowRight" size={18} style={variant === 'primary' ? { ['--icon-accent' as string]: '#0A0A0A' } : undefined} />
    </a>
  );
}
