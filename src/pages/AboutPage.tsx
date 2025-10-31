import { About } from '../components/About';
import { Award } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { PageHero } from '../components/PageHero';
import { SEO, organizationSchema, localBusinessSchema } from '../components/SEO';

export function AboutPage() {
  const timeline = [
    { year: '2009', event: 'Hamilton Group founded with a focus on interior design' },
    { year: '2012', event: 'Expanded into real estate services and property development' },
    { year: '2015', event: 'Added architectural division and structural engineering' },
    { year: '2018', event: 'Launched hospitality division specializing in hotel and restaurant design' },
    { year: '2020', event: 'Integrated smart technology solutions across all divisions' },
    { year: '2024', event: 'Celebrating 15 years of excellence with 500+ completed projects' }
  ];

   const awards = [
    {
      title: 'Award of Honor - by Radio City',
      image: '/images/award/radio.jpg',
    },
    {
      title: 'Award of Honor - by Times of India',
      image: '/images/award/times.jpg',
    },
    {
      title: 'Award of Honor - by Sona Creatives Group',
      image: '/images/award/sona.jpg',
    },
  ];

  return (
    <div>
      <SEO
        title="About Us"
        description="Discover Hamilton Group's journey of innovation and excellence in interior design, real estate, construction, and hospitality over the past five years."
        schemaData={organizationSchema}
      />
    <div>
      {/* Hero Section */}
      <PageHero
        title="About Hamilton Group"
        subtitle="Our Story"
        description="Five years of innovation, excellence, and integrated solutions across four specialized divisions, creating spaces that inspire and endure."
        variant="image"
         backgroundImage="https://images.unsplash.com/photo-1758597129071-29bc78c021e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBvZmZpY2UlMjBidWlsZGluZyUyMG1vZGVybiUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NTg2MTQ3Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        showBackButton
        backTo="/"
      />

      {/* Main About Content */}
      <About />

      

      {/* Awards & Recognition */}
       {/* Awards & Recognition */}
<section className="py-20">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold text-primary mb-4">Awards & Recognition</h2>
      <p className="text-xl text-muted-foreground">
        Our commitment to excellence has been recognized by industry leaders
      </p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {awards.map((award, index) => (
        <Card key={index} className="border-purple-100 shadow-lg">
          <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
            <img
              src={award.image}
              alt={award.title}
              className="h-80 w-auto object-contain rounded-lg shadow-md"
            />
            <div className="flex items-center justify-center space-x-2">
              <Award className="h-6 w-6 text-primary" />
              <span className="text-lg font-medium">{award.title}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
</section>
</div>
    </div>
  );
}