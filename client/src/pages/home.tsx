import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { CourseBrowser } from "@/components/course-browser";
import { StatsSection } from "@/components/stats-section";
import { FeaturesSection } from "@/components/features-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <CourseBrowser />
      <StatsSection />
      <FeaturesSection />
      <Footer />
    </div>
  );
}
