import { ArrowLeft, CheckCircle, Star, TrendingUp, Users, Target, Award, Building } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHero } from '../../components/PageHero';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

export function RealEstatePage() {
  const services = [
    {
  title: 'Main Gate of Krishna Palace',
  description: 'A grand entrance that reflects the royal heritage and architectural elegance of Krishna Palace.',
  features: ['Royal Architecture', 'Security Gate', 'Elegant Design', 'Welcoming Ambiance'],
  image: '../images/real/entry.png'
},
{
  title: 'Temple Area',
  description: 'A serene and spiritual space designed for devotion and peace within the palace premises.',
  features: ['Sacred Atmosphere', 'Traditional Design', 'Peaceful Surroundings', 'Cultural Significance'],
  image: '../images/real/temple.jpg'
},
{
  title: 'Park Area',
  description: 'A lush green park with landscaped gardens offering relaxation and recreational space.',
  features: ['Beautiful Landscaping', 'Children’s Play Zone', 'Walking Tracks', 'Eco-friendly Design'],
  image: '../images/real/park.jpg'
},
{
  title: 'Clubhouse',
  description: 'A modern clubhouse with premium facilities for leisure, fitness, and social gatherings.',
  features: ['Gym & Fitness Center', 'Swimming Pool', 'Banquet Hall', 'Indoor Games'],
  image: '../images/real/clubhouse.jpg'
},
{
  title: 'Planning of Area',
  description: 'Meticulously planned layouts ensuring convenience, comfort, and easy accessibility.',
  features: ['Efficient Layout', 'Road Connectivity', 'Green Spaces', 'Well-Defined Zones'],
  image: '../images/real/p1.png'
},
{
  title: 'Plan of Krishna Palace',
  description: 'An overall master plan showcasing the vision and design of Krishna Palace.',
  features: ['Architectural Blueprint', 'Strategic Design', 'Integrated Amenities', 'Future Development Scope'],
  image: '../images/real/project.png'
}

  ];

  const process = [
    {
      step: '01',
      title: 'Market Research',
      description: 'Comprehensive analysis of market trends, demographics, and opportunities',
      duration: '2-4 weeks'
    },
    {
      step: '02',
      title: 'Site Selection',
      description: 'Strategic location identification based on your investment goals',
      duration: '3-6 weeks'
    },
    {
      step: '03',
      title: 'Due Diligence',
      description: 'Thorough property evaluation, legal checks, and financial analysis',
      duration: '4-8 weeks'
    },
    {
      step: '04',
      title: 'Deal Execution',
      description: 'Negotiation, financing, and transaction completion',
      duration: '2-6 weeks'
    }
  ];

  const testimonials = [
    
     {
      name: 'Rajesh Kumar',
      role: 'Homeowner',
      project: 'Dream Home Construction',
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
    {
      name: 'Neha Sharma',
      role: 'Corporate Client',
      project: 'Office Space Design',
      rating: 5,
      comment: 'The office space they designed for us is modern, functional, and truly inspiring for our team.',
      avatar: '/images/testimonials/neha.jpeg'
    },
  ];

  const stats = [
    { number: '250+', label: 'Properties Sold' },
    { number: '1,200+', label: 'Successful Transactions' },
    { number: '95%', label: 'Client Retention Rate' },
    { number: '25+', label: 'Market Awards' }
  ];

  const marketInsights = [
    {
      metric: 'Average ROI',
      value: '18.5%',
      trend: '+2.3%',
      description: 'Annual return on investment across our portfolio'
    },
    {
      metric: 'Properties Managed',
      value: '50+',
      trend: '+15%',
      description: 'Active properties under our management'
    },
    {
      metric: 'Market Coverage',
      value: '10 Cities',
      trend: '+3',
      description: 'Major metropolitan areas we serve'
    },
    {
      metric: 'Client Satisfaction',
      value: '98.7%',
      trend: '+1.2%',
      description: 'Client satisfaction rating across all services'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <PageHero
        title="Real Estate"
        subtitle="Strategic Property Solutions"
        description="Navigate the real estate market with confidence through our comprehensive property acquisition, development, and investment services."
        variant="image"
        backgroundImage="https://images.unsplash.com/photo-1627257363565-4bc682c69e8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlJTIwcHJvcGVydHklMjBleHRlcmlvcnxlbnwxfHx8fDE3NTYzMTY0MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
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
            <span className="text-purple-600 font-medium">Real Estate</span>
          </div>
        </div>
      </section>

      {/* Market Insights */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl mb-4">Market Performance</h2>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto">
              Our data-driven approach delivers consistent results across diverse market conditions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {marketInsights.map((insight, index) => (
              <Card key={index} className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center mb-2">
                    <span className="font-heading text-3xl font-bold">{insight.value}</span>
                    <div className="flex items-center ml-2 text-green-300">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      <span className="text-sm">{insight.trend}</span>
                    </div>
                  </div>
                  <h3 className="font-semibold mb-2">{insight.metric}</h3>
                  <p className="text-sm text-purple-100">{insight.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl mb-4 text-gray-900">Real Estate Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive real estate solutions from residential luxury to commercial investments.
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
            <h2 className="font-heading text-3xl md:text-4xl mb-4 text-gray-900">Our Investment Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A systematic approach to identifying, evaluating, and securing the best real estate opportunities.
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
                    <Building className="w-4 h-4 mr-1" />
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
            <h2 className="font-heading text-3xl md:text-4xl mb-4 text-gray-900">Client Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from investors and businesses who have achieved their real estate goals with our expertise.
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
          <h2 className="font-heading text-3xl md:text-4xl mb-6">Ready to Invest in Real Estate?</h2>
          <p className="text-xl text-purple-100 mb-8">
            Let's discuss your investment goals and find the perfect property opportunities for your portfolio.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-white text-purple-700 hover:bg-gray-100">
                Start Investing
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button size="lg" variant="outline" className="border-white text-purple-700 hover:bg-white/10">
                View Properties
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}