import { Hero } from '../components/sections/Hero';
import { ProjectGallery } from '../components/sections/ProjectGallery';
import { ServiceCards } from '../components/sections/ServiceCards';
import { StatsBar } from '../components/sections/StatsBar';

export function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ServiceCards />
      <ProjectGallery limit={3} />
    </>
  );
}
