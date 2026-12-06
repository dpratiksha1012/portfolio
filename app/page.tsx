import Nav from "./components/Nav";
import Hero from "./components/Hero";
import StatsStrip from "./components/StatsStrip";
import FeaturedProjects from "./components/FeaturedProjects";
import LearningRadar from "./components/LearningRadar";
import ReusableComponentsPreview from "./components/ReusableComponentsPreview";
import AboutPreview from "./components/AboutPreview";
import BlogsPreview from "./components/BlogsPreview";
import ContactCTA from "./components/ContactCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-[var(--color-ink)]">
      <Nav />
      <main className="flex-1">
        <Hero />
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 pb-20">
          <StatsStrip />

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <FeaturedProjects />
            </div>
            <div className="flex flex-col gap-6">
              <LearningRadar />
              <ReusableComponentsPreview />
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <AboutPreview />
            <BlogsPreview />
            <ContactCTA />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
