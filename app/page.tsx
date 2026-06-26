import Header from '@/components/Header';
import Hero from '@/components/Hero';
import PipelineModules from '@/components/PipelineModules';
import PricingMatrix from '@/components/PricingMatrix';
import SocialProof from '@/components/SocialProof';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <a
        href="#top-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-signal-amber focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Header />
      <main id="top-content">
        <Hero />
        <PipelineModules />
        <PricingMatrix />
        <SocialProof />
      </main>
      <Footer />
    </>
  );
}
