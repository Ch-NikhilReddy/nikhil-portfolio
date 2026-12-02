import { CarExperience } from '@/components/car/CarExperience';
import { AboutSection } from '@/components/sections/AboutSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { GitHubActivity } from '@/components/sections/GitHubActivity';
import { ProjectsGarage } from '@/components/sections/ProjectsGarage';
import { SiteFooter } from '@/components/sections/SiteFooter';
import { SiteHeader } from '@/components/sections/SiteHeader';
import { SkillIndex } from '@/components/sections/SkillIndex';

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <CarExperience />
        <AboutSection />
        <ExperienceSection />
        <SkillIndex />
        <ProjectsGarage />
        <GitHubActivity />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
