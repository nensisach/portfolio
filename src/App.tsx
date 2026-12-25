/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ProfileSidebar } from './components/ProfileSidebar';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResearchSection } from './components/ResearchSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationSection } from './components/EducationSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8F8F5] text-[#252B32]">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#10243A] focus:text-[#F8F8F5] focus:text-sm"
      >
        Skip to content
      </a>

      <div className="max-w-[1060px] mx-auto px-6 md:px-10 pt-2 pb-16 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 md:gap-x-10 lg:gap-x-12 items-start">
          {/* Left Sticky Profile & Section Navigation Sidebar */}
          <ProfileSidebar />

          {/* Right Scrollable Editorial Reading Column */}
          <main className="md:col-span-8 space-y-16 md:space-y-20 min-w-0">
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <ResearchSection />
            <ExperienceSection />
            <EducationSection />
            <AchievementsSection />
            <ContactSection />
            <Footer />
          </main>
        </div>
      </div>
    </div>
  );
}
