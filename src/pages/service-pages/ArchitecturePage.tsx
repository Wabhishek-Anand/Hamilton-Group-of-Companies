import { ArrowLeft, CheckCircle, Star, Compass, Users, Target, Award, Ruler } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHero } from '../../components/PageHero';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from '../../components/ui/dialog';
import { useState } from 'react';

export function ArchitecturePage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const services = [
    {
      title: '',
      description: '',
      features: [''],
      image: ''
    },
     {
      title: '',
      description: '',
      features: [''],
      image: ''
    },
     {
      title: '',
      description: '',
      features: [''],
      image: ''
    },
     {
      title: '',
      description: '',
      features: [''],
      image: ''
    },
    
  ];
 const galleryImages = [
    "../images/contruction/c1.png",
    "../images/contruction/c2.png",
    "../images/contruction/c3.jpg",
    "../images/contruction/c4.jpeg",
    "../images/contruction/c5.jpeg",
    "../images/contruction/c6.jpeg",
  
   
  ];
  const process = [
    {
      step: '01',
      title: 'Conceptual Design',
      description: 'Initial design concepts, site analysis, and program development',
      duration: '4-6 weeks'
    },
    {
      step: '02',
      title: 'Design Development',
      description: 'Detailed drawings, material selection, and system coordination',
      duration: '8-12 weeks'
    },
    {
      step: '03',
      title: 'Construction Documents',
      description: 'Technical drawings, specifications, and permit applications',
      duration: '6-10 weeks'
    },
    {
      step: '04',
      title: 'Construction Administration',
      description: 'Project oversight, quality control, and contractor coordination',
      duration: '12-36 months'
    }
  ];

  
  const stats = [
    { number: '100+', label: 'Projects Designed' },
    { number: '25', label: 'LEED Certifications' },
    { number: '12', label: 'Design Awards' },
    { number: '100%', label: 'Code Compliance' }
  ];

  const certifications = [
    {
      name: 'LEED AP BD+C',
      description: 'Leadership in Energy and Environmental Design',
      icon: '🌱'
    },
    {
      name: 'AIA Membership',
      description: 'American Institute of Architects',
      icon: '🏛️'
    },
    {
      name: 'PE Licensed',
      description: 'Professional Engineering License',
      icon: '⚙️'
    },
    {
      name: 'NCARB Certified',
      description: 'National Council of Architectural Registration Boards',
      icon: '📐'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <PageHero
        title="Construction"
        subtitle="Building the Future"
        description="Create iconic structures that stand the test of time through innovative construction practices, sustainable methods, and structural excellence."
        variant="image"
        backgroundImage="https://images.unsplash.com/photo-1652173254238-38fb2aa89ffd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZyUyMGRlc2lnbnxlbnwxfHx8fDE3NTYzMTY0OTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        showBackButton
        backTo="/services"
      >
        <div className="flex flex-wrap justify-center gap-6 text-gray-200">
          {stats.map((stat, index) => (
            <div key={index} className="text-center bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg">
              <div className="font-heading text-2xl font-bold text-white">{stat.number}</div>
              <div className="text-sm text-purple-200">{stat.label}</div>
            </div>
          ))}
        </div>
      </PageHero>

      {/* Navigation Breadcrumb */}
      <section className="py-4 bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-purple-600">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-purple-600">Services</Link>
            <span>/</span>
            <span className="text-purple-600 font-medium">Contruction</span>
          </div>
        </div>
      </section>

      {/* Certifications 
        <section className="py-16 bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl mb-4">Professional Certifications</h2>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto">
              Our team maintains the highest professional standards with recognized industry certifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="bg-white/10 backdrop-blur-sm border-white/20 text-white text-center">
                <CardContent className="p-6">
                  <div className="text-4xl mb-3">{cert.icon}</div>
                  <h3 className="font-semibold mb-2">{cert.name}</h3>
                  <p className="text-sm text-purple-100">{cert.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>  */}

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl mb-4 text-gray-900">Construction Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From concept to construction, we provide comprehensive architectural services for every project type.
            </p>
          </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {galleryImages.map((image, index) => (
              <Dialog key={index}>
                <DialogTrigger asChild>
                  <Card 
                    className="group overflow-hidden border-purple-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                    onClick={() => setSelectedImage(image)}
                  >
                    <div className="relative h-64 overflow-hidden">
                      <ImageWithFallback
                        src={image}
                        alt={`Interior Design ${index + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </Card>
                </DialogTrigger>
                <DialogContent className="max-w-5xl max-h-[95vh] p-2 bg-black/95 border-none">
                  <DialogTitle className="sr-only">Interior Design Image {index + 1}</DialogTitle>
                  <DialogDescription className="sr-only">
                    High-resolution view of interior design project showcasing Hamilton Group's work
                  </DialogDescription>
                  <div className="relative flex items-center justify-center h-full">
                    <ImageWithFallback
                      src={image}
                      alt={`Interior Design ${index + 1}`}
                      className="max-w-full max-h-[90vh] object-contain rounded-lg"
                    />
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>

          {/* Services Grid 
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group overflow-hidden border-purple-100 hover:shadow-xl transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <Badge className="bg-white/90 text-purple-700 hover:bg-white">
                      {service.title}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-heading text-xl mb-3 text-gray-900">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>  */}
        </div>
      </section>

      {/* Design Process Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-white to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl mb-4 text-gray-900">Design Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our structured approach ensures every project meets the highest standards of design and construction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <Card key={index} className="text-center border-purple-100 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="font-heading text-lg font-bold">{step.step}</span>
                  </div>
                  <h3 className="font-heading text-lg mb-3 text-gray-900">{step.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{step.description}</p>
                  <div className="flex items-center justify-center text-sm text-purple-600">
                    <Ruler className="w-4 h-4 mr-1" />
                    {step.duration}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
     

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-4xl mb-6">Ready to Design Your Vision?</h2>
          <p className="text-xl text-purple-100 mb-8">
            Let's collaborate to create architectural solutions that exceed your expectations and stand the test of time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-white text-purple-700 hover:bg-gray-100">
                Start Your Project
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button size="lg" variant="outline" className="border-white text-purple-700 hover:bg-white/10">
                View Our Work
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}