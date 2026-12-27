import { posts } from '#content';
import { Header } from '@/components/header';
import { BackgroundCanvas } from '@/components/background-canvas';
import { Footer } from '@/components/footer';
import { PageTransition } from '@/components/page-transition';
import { BlogListing, type BlogPostSummary } from '@/components/blog-listing';

export default function BlogPage() {
  const visible: BlogPostSummary[] = posts
    .filter(p => !p.hidden)
    .map(({ slug, title, date, excerpt, image, icon, tags }) => ({
      slug,
      title,
      date,
      excerpt,
      image,
      icon,
      tags,
    }));

  return (
    <>
      <BackgroundCanvas />
      <Header />
      <PageTransition>
        <BlogListing posts={visible} serverYear={String(new Date().getFullYear())} />
      </PageTransition>
      <Footer />
    </>
  );
}
