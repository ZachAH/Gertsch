import { PageBanner } from '../components/layout/PageBanner';
import { ProjectGallery } from '../components/sections/ProjectGallery';

export function Portfolio() {
  return (
    <>
      <PageBanner
        eyebrow="Portfolio"
        title="A Project Portfolio Designed To Convey Capability At A Glance"
        description="This work sample is positioned to speak to timber companies, development groups, municipalities, and large landowners who need a contractor capable of sustained output across varied terrain and project types."
      />
      <ProjectGallery showHeader={false} />
    </>
  );
}
