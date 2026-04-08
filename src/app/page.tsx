import HeroSection from '@/components/home/HeroSection';
import FeaturedWriting from '@/components/home/FeaturedWriting';
import NewsletterSection from '@/components/home/NewsletterSection';
import { getFeaturedPosts } from '@/lib/dummy-data';

export default function Home() {
  const featuredPosts = getFeaturedPosts(3);

  return (
    <>
      <HeroSection />
      <FeaturedWriting posts={featuredPosts} />
      <NewsletterSection />
    </>
  );
}
