import { Portfolio } from '../components/Portfolio';
import { PageHero } from '../components/PageHero';
import { SEO, organizationSchema, localBusinessSchema } from '../components/SEO';

export function PortfolioPage() {
  return (
    <div>
      {/* Hero Section */}
      <SEO
        title="Our Portfolio"
        description="Explore our diverse collection of successful projects across all four divisions, showcasing our commitment to excellence, innovation, and client satisfaction."
        schemaData={localBusinessSchema}
      />
      <PageHero
        title="Our Portfolio"
        subtitle="Showcasing Excellence"
        description="Explore our diverse collection of successful projects across all four divisions, showcasing our commitment to excellence, innovation, and client satisfaction."
        variant="image"
         backgroundImage="https://images.unsplash.com/photo-1660486615549-d50a6564e865?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwcG9ydGZvbGlvJTIwc2hvd2Nhc2V8ZW58MXx8fHwxNzU4NjEzMDI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        showBackButton
        backTo="/"
      />

      {/* Portfolio Content */}
      <Portfolio />
    </div>
  );
}