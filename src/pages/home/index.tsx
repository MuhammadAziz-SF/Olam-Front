import { Hero } from '../../components/hero';
import { DiagnosticsSection } from '../../components/diagnostics-section';
import { ServicesMosaic } from '../../components/services-mosaic';
import { SpecialistFinder } from '../../components/specialist-finder';
import { DoctorsSection } from '../../components/doctors-section';
import { ReviewsSection } from '../../components/reviews-section';
import { ArticlesSection } from '../../components/articles-section';
import { BranchesSection } from '../../components/branches-section';

export function HomePage() {
  return (
    <div>
      <Hero />
      <DiagnosticsSection />
      <ServicesMosaic />
      <SpecialistFinder />
      <DoctorsSection />
      <ReviewsSection />
      <ArticlesSection />
      <BranchesSection />
    </div>
  );
}
