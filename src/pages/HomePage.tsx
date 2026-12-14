import { SeoHead } from '../components/SeoHead';
import { HeroSection } from '../components/home/HeroSection';
import { WhatWeDoSection } from '../components/home/WhatWeDoSection';
import { MissionVisionValuesSection } from '../components/home/MissionVisionValuesSection';
import { ItSolutionsSection } from '../components/home/ItSolutionsSection';
import { PartnersSection } from '../components/home/PartnersSection';
import { CtaBannerSection } from '../components/home/CtaBannerSection';

export function HomePage() {
  return (
    <>
      <SeoHead page="home" />
      <main className="min-h-screen bg-[#F4F6F9]">
        <HeroSection />
        <WhatWeDoSection />
        <MissionVisionValuesSection />
        <ItSolutionsSection />
        <PartnersSection />
        <CtaBannerSection />
      </main>
    </>
  );
}
