import { ArrowLeft, CheckCircle, Star, Clock, Users, Target, Award, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { PageHero } from '../../components/PageHero';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from '../../components/ui/dialog';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

export function InteriorDesignPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Gallery images for card display
  const galleryImages = [
    "../images/interior/1.jpeg",
    "../images/interior/2.jpg",
    "../images/interior/3.jpeg",
    "../images/interior/4.jpg",
    "../images/interior/5.jpeg",
    "../images/interior/6.jpeg",
    "../images/interior/7.jpg",
    "../images/interior/8.jpeg",
    "../images/interior/9.jpeg",
  ];
  const services = [
    {
      title: 'Residential Design',
      description: 'Complete home transformations from concept to completion',
      features: ['Space Planning', 'Color Consultation', 'Furniture Selection', 'Lighting Design'],
      image: '../images/interior/15.jpeg'
    },
    {
      title: 'Kitchen Design',
      description: 'Modern, functional kitchens that blend style with efficiency',
      features: ['Custom Cabinetry', 'Appliance Integration', 'Storage Solutions', 'Island Design'],
      image: '../images/interior/9.jpeg'
    },
    {
      title: 'Bedroom Sanctuaries',
      description: 'Peaceful retreats designed for comfort and relaxation',
      features: ['Master Suite Planning', 'Walk-in Closets', 'Ambient Lighting', 'Custom Bedding'],
      image: '../images/interior/14.jpeg'
    },
    {
      title: 'Office Spaces',
      description: 'Productive work environments that inspire creativity',
      features: ['Ergonomic Design', 'Technology Integration', 'Acoustic Solutions', 'Collaborative Areas'],
      image: '../images/interior/1.jpeg'
    },
    {
      title: 'Restaurant Design',
      description: 'Memorable dining experiences through thoughtful design',
      features: ['Atmosphere Creation', 'Seating Layouts', 'Kitchen Flow', 'Brand Integration'],
      image: '../images/interior/11.jpeg'
    },
    {
      title: 'Luxury Bathrooms',
      description: 'Spa-like retreats with premium fixtures and finishes',
      features: ['Wet Room Design', 'Premium Materials', 'Smart Features', 'Custom Vanities'],
      image: 'https://images.unsplash.com/photo-1677553512940-f79af72efd1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXRocm9vbSUyMGludGVyaW9yJTIwZGVzaWduJTIwbHV4dXJ5fGVufDF8fHx8MTc1NjMxNjM1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Consultation',
      description: 'Understanding your vision, lifestyle, and functional requirements',
      duration: '1-2 weeks'
    },
    {
      step: '02', 
      title: 'Design Development',
      description: 'Creating detailed plans, 3D renderings, and material selections',
      duration: '3-4 weeks'
    },
    {
      step: '03',
      title: 'Project Management',
      description: 'Coordinating contractors, deliveries, and installation schedules',
      duration: '6-12 weeks'
    },
    {
      step: '04',
      title: 'Final Styling',
      description: 'Adding finishing touches, artwork, and accessories',
      duration: '1-2 weeks'
    }
  ];

  const testimonials = [
     
     {
      name: 'Rajesh Kumar',
      role: 'Homeowner',
      project: 'Ranchi',
      rating: 5,
      comment: 'They designed and built my dream home in Ranchi. The interiors are stunning, and the construction quality is top-notch.',
      avatar: '/images/testimonials/rajesh.jpeg'
    },
    {
      name: 'Priya Singh',
      role: 'Restaurant Owner',
      project: 'Restaurant Interior Design',
      rating: 5,
      comment: 'The team created a beautiful interior for my restaurant. Customers love the ambiance and it has boosted my business!',
      avatar: '/images/testimonials/priya.jpeg'
    },
    {
      name: 'Amit Verma',
      role: 'Real Estate Investor',
      project: 'Real Estate Consulting',
      rating: 5,
      comment: 'Their real estate consulting helped me acquire the right properties in Ranchi. I’m very happy with the ROI.',
      avatar: '/images/testimonials/amit.jpeg'
    },
   
  ];

  const stats = [
    { number: '100+', label: 'Projects Completed' },
    { number: '3', label: 'Years Experience' },
    { number: '98%', label: 'Client Satisfaction' },
    { number: '50+', label: 'Design Awards' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <PageHero
        title="Interior Design"
        subtitle="Transform Your Space"
        description="Create beautiful, functional spaces that reflect your personality and enhance your lifestyle with our comprehensive interior design services."
        variant="image"
        backgroundImage="https://images.unsplash.com/photo-1679862342541-e408d4f3ab80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBpbnRlcmlvciUyMGRlc2lnbiUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzU2Mjc2NzAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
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
            <span className="text-purple-600 font-medium">Interior Design</span>
          </div>
        </div>
      </section>

      {/* Interior Design Portfolio Gallery */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-white to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl mb-4 text-gray-900">Our Interior Design Portfolio</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our stunning collection of interior design projects showcasing luxury, functionality, and innovative aesthetics.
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
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl mb-4 text-gray-900">Our Interior Design Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From residential spaces to commercial environments, we create interiors that inspire and function beautifully.
            </p>
          </div>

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
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-white to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl mb-4 text-gray-900">Our Design Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A proven methodology that ensures your vision becomes reality while staying on time and budget.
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
                    <Clock className="w-4 h-4 mr-1" />
                    {step.duration}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl mb-4 text-gray-900">What Our Clients Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real feedback from clients who trusted us with their most important spaces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-purple-100">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{testimonial.comment}"</p>
                  <div className="border-t pt-4">
                    <div className="font-medium text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                    <Badge variant="outline" className="mt-2 text-xs">
                      {testimonial.project}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-4xl mb-6">Ready to Transform Your Space?</h2>
          <p className="text-xl text-purple-100 mb-8">
            Let's discuss your interior design project and create a space that truly reflects your style and needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-white text-purple-700 hover:bg-gray-100">
                Start Your Project
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                View Our Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}