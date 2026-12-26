import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import KnowledgeHubHero from '@/features/blog/components/KnowledgeHubHero';
import ArticleGrid from '@/features/blog/components/ArticleGrid';
import { BLOG_TOPICS, topicFromSlug, topicPath } from '@/config/articleTopics';

export const revalidate = 1800;
export const dynamicParams = false;

type Props = { params: Promise<{ topic: string }> };

export function generateStaticParams() {
  return BLOG_TOPICS.map((topic) => ({ topic: topicPath(topic).split('/').pop()! }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = topicFromSlug((await params).topic);
  return {
    title: `${topic ?? 'Topic'} Articles | Cee Writing`,
    description: `Every Cee Writing guide about ${topic?.toLowerCase()}, newest first.`,
    // A filtered copy of the blog list: people can browse it, Google should show the articles themselves.
    robots: { index: false, follow: true },
  };
}

export default async function BlogTopicPage({ params }: Props) {
  const topic = topicFromSlug((await params).topic);
  if (!topic) notFound();
  return (
    <main className="bg-bg-main min-h-screen text-text-primary">
      <Navbar />
      <KnowledgeHubHero topic={topic} />
      <ArticleGrid showViewAll limit={500} topicFilter={topic} />
      <Footer />
    </main>
  );
}
