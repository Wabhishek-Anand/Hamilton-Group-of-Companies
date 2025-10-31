import { Contact } from '../components/Contact';
import { PageHero } from '../components/PageHero';
import { SEO, organizationSchema, localBusinessSchema } from '../components/SEO';

export function ContactPage() {
  return (
    <div>
      <SEO
        title="Contact Us"
        description="Get in touch with Hamilton Group for your interior design, real estate, and construction needs."
        schemaData={localBusinessSchema}
      />
    
    <div>
      {/* Hero Section */}
      <PageHero
        title="Contact Us"
        subtitle="Get In Touch"
        description="Ready to start your next project? Get in touch with our team of experts and discover how we can bring your vision to life."
        variant="image"
       backgroundImage="https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBjb250YWN0JTIwcmVjZXB0aW9uJTIwZGVza3xlbnwxfHx8fDE3NTg2MTQ3ODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        showBackButton
        backTo="/"
      />

      {/* Contact Content */}
      <Contact />
    </div>
    </div>
  );
}