import { Hero } from '../components/sections/Hero';
import { Clients } from '../components/sections/Clients';
import { Industries } from '../components/sections/Industries';
import { Expertise } from '../components/sections/Expertise';
import { CTA } from '../components/sections/CTA';

export const Home = () => {
  return (
    <main>
      <Hero />
      <Clients />
      <Industries />
      <Expertise />
      <CTA />
    </main>
  );
};

