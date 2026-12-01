import { HeroContent } from './hero-content';
import { HeroImage } from './hero-image';

export function Hero() {
  return (
    <section className="olam-hero olam-gutter">
      <div className="olam-hero-grid">
        <HeroContent />
        <HeroImage />
      </div>
    </section>
  );
}
