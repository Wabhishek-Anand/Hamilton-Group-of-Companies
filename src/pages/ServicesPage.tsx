import { ArrowRight, Clock, CheckCircle, MapPin, Calendar, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { PageHero } from '../components/PageHero';
import { SEO, organizationSchema, localBusinessSchema } from '../components/SEO';
export function ServicesPage() {
  const services = [
    {
      icon: '🏠',
      title: 'Interior Design',
      description: 'Transform spaces with our innovative interior design solutions that blend functionality with aesthetic appeal.',
      features: ['Residential & Commercial Design', 'Space Planning & Layout', 'Custom Furniture Design', '3D Visualization'],
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMGRlc2lnbiUyMG1vZGVybnxlbnwxfHx8fDE3NTYwMTkxMDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      href: '/services/interior-design'
    },
    {
      icon: '🏢',
      title: 'Real Estate',
      description: 'Comprehensive real estate services from property acquisition to investment management and development.',
      features: ['Property Acquisition', 'Investment Consulting', 'Property Development', 'Asset Management'],
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsJTIwZXN0YXRlJTIwbW9kZXJufGVufDF8fHx8MTc1NjAxOTEwNHww&ixlib=rb-4.1.0&q=80&w=1080',
      href: '/services/real-estate'
    },
    {
      icon: '📐',
      title: 'Construction',
      description: 'Innovative construction solutions that combine aesthetic vision with structural integrity and sustainability.',
      features: ['Conceptual Design', 'Structural Engineering', 'Sustainable Design', 'Project Coordination'],
      image: './images/contruction/c2.png',
      href: '/services/architecture'
    },
    {
      icon: '☕',
      title: 'Hospitality',
      description: 'Specialized design and consulting services for hotels, restaurants, and entertainment venues.',
      features: ['Hotel & Resort Design', 'Restaurant Planning', 'Guest Experience Optimization', 'Operational Efficiency'],
      image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbGl0eSUyMGRlc2lnbnxlbnwxfHx8fDE3NTYwMTkxMDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      href: '/services/hospitality'
    }
  ];

  return (
    <div>
      <SEO
        title="Our Services"
        description="Explore the comprehensive services offered by Hamilton Group. Best Interior Design, Real Estate, Construction, and Hospitality Solutions."
        schemaData={localBusinessSchema}
      />
    
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <PageHero
        title="Our Services"
        subtitle="Comprehensive Solutions"
        description="Comprehensive solutions across four specialized divisions, delivering excellence from concept to completion with unmatched expertise and innovation."
        variant="image"
        backgroundImage="https://images.unsplash.com/photo-1703355685639-d558d1b0f63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZyUyMGV4dGVyaW9yfGVufDF8fHx8MTc1ODYwNzcyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      />
      
      <section className="py-20 bg-gradient-to-br from-purple-50 via-white to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-purple-100 overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl">
                    <span className="text-2xl">{service.icon}</span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-2">
                    <Link to={service.href} className="flex-1">
                      <Button className="w-full" variant="outline">
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                    <Link to="/contact" className="flex-1">
                      <Button className="w-full">
                        Get Started
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Ongoing Projects */}
      

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let our integrated team of experts bring your vision to life with comprehensive 
            solutions across all four divisions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800">
                Start Your Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button size="lg" variant="outline">
                View More Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
    </div>
  );
}