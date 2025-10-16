import { Contact as ContactSection } from '../components/sections/Contact';
import { PageHeader } from '../components/ui/PageHeader';

export const Contact = () => {
  return (
    <main>
      <PageHeader
        title="Laten We Samenwerken"
        subtitle="Contact"
        description="Neem contact met ons op voor meer informatie over onze diensten of voor een vrijblijvende offerte"
        backgroundImage="/assets/fotosproductiehal/IMG_1825.jpg"
      />
      <ContactSection />
    </main>
  );
};

