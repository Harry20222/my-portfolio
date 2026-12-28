import Navbar from '@/components/Navbar';
import ScrollProgress from '@/components/ScrollProgress';
import Hero from '@/components/Hero';
import Activities from '@/components/Activities';
import ProjectsGrid from '@/components/ProjectsGrid';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen text-[var(--text-body)] selection:bg-[var(--accent)] selection:text-[var(--on-accent)]">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Activities>
        <ProjectsGrid />
      </Activities>
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}
