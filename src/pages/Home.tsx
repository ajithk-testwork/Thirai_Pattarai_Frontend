import { PageTransition } from '../components/ui/PageTransition';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Programs } from '../components/sections/Programs';
import { TrainingJourney } from '../components/sections/TrainingJourney';
import { Mentors } from '../components/sections/Mentors';
import { Gallery } from '../components/sections/Gallery';
import { Testimonials } from '../components/sections/Testimonials';
import { AdmissionCTA } from '../components/sections/AdmissionCTA';

export function Home() {
  return (
    <PageTransition>
      <Hero />
      <About />
      <Programs />
      <TrainingJourney />
      <Mentors />
      <Gallery />
      <Testimonials />
      <AdmissionCTA />
    </PageTransition>
  );
}
