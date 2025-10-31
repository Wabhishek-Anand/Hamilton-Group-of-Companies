import { Team } from '../components/Team';
import { PageHero } from '../components/PageHero';
import { SEO, organizationSchema, localBusinessSchema } from '../components/SEO';

export function TeamPage() {
  return (
    <div>
      <SEO
        title="Our Team"
        description="Meet the passionate professionals behind Hamilton Group."
        schemaData={organizationSchema}
      />
      {/* Hero Section */}
      <PageHero
        title="Our Team"
        subtitle="Meet the Experts"
        description="Meet the passionate professionals who bring creativity, expertise, and dedication to every project across our four specialized divisions."
        variant="image"
         backgroundImage="https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwbWVldGluZyUyMG9mZmljZXxlbnwxfHx8fDE3NTg2MTMwMTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        showBackButton
        backTo="/"
      />

      {/* Team Content */}
      <Team />
    </div>
  );
}