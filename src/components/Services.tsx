import { Home, Building2, Compass, Coffee, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Services() {
  const services = [
    {
      icon: Home,
      title: 'Interior Design',
      description: 'Transform your spaces with our award-winning interior design services. From residential to commercial projects.',
      image: 'https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbnRlcmlvciUyMGRlc2lnbiUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzU2MDE4NzE2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      features: ['Space Planning', 'Custom Furniture', '3D Visualization', 'Color Consultation'],
    },
    {
      icon: Building2,
      title: 'Real Estate',
      description: 'Comprehensive real estate solutions including buying, selling, and property management services.',
      image: 'https://images.unsplash.com/photo-1627257363565-4bc682c69e8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlJTIwaG91c2UlMjBleHRlcmlvcnxlbnwxfHx8fDE3NTYwMTg3MTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      features: ['Property Sales', 'Investment Advice', 'Market Analysis', 'Property Management'],
    },
    {
      icon: Compass,
      title: 'Construction',
      description: 'Innovative architectural solutions that blend functionality with aesthetic appeal for lasting impact.',
      image: './imaeges/contruction/c2.png',
      features: ['Concept Design', 'Planning Permission', 'Structural Engineering', 'Project Management'],
    },
    {
      icon: Coffee,
      title: 'Hospitality',
      description: 'Specialized hospitality design and consulting services for hotels, restaurants, and entertainment venues.',
      image: 'https://images.unsplash.com/photo-1683914791867-7d65ac8893de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGhvc3BpdGFsaXR5JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU2MDE3MjMzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      features: ['Hotel Design', 'Restaurant Layouts', 'Guest Experience', 'Brand Integration'],
    },
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Four specialized divisions working together to deliver comprehensive solutions 
            for all your design and development needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                <div className="absolute top-4 left-4">
                  <div className="bg-white/90 p-3 rounded-full">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      {feature}
                    </div>
                  ))}
                </div>
                
                <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}