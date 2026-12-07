import { NextResponse } from 'next/server';
import { communityGroup, COMMUNITY_URL } from '@/config/community';

/**
 * /join/<group> sends visitors to that group's WhatsApp invite. Pages never print the raw
 * invite link, so it can be changed in one place and is harder for spam bots to scrape.
 * Temporary redirect: the destination changes whenever an invite link is reset.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ group: string }> }) {
  const { group } = await params;
  const target = communityGroup(group)?.inviteUrl ?? COMMUNITY_URL;
  const response = NextResponse.redirect(target, 302);
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  response.headers.set('Cache-Control', 'no-store');
  return response;
}
