import React from 'react';
import Link from 'next/link';
import { helpForArticle } from '../relatedHelp';

/** "Need help with this?" links at the end of an article, matched to what the article is about. */
export default function ArticleHelpLinks({ slug, title, tags }: { slug: string; title: string; tags?: string[] | null }) {
  const links = helpForArticle(slug, title, tags);
  return (
    <section aria-labelledby="article-help-heading" className="my-12 border-t border-gold/20 pt-8">
      <h2 id="article-help-heading" className="font-space text-2xl font-bold text-text-primary">Need help with this?</h2>
      <p className="mt-2 leading-relaxed text-text-muted">
        These pages explain what we do, what it costs and what to send us.
      </p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="flex h-full flex-col rounded-xl border border-white/[0.08] bg-bg-card p-5 transition hover:border-gold/50">
              <span className="font-space font-bold leading-snug text-gold">{link.label}</span>
              <span className="mt-2 text-sm leading-relaxed text-text-muted">{link.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
