import { ArrowRight, Users, Award, Clock, MapPin, CheckCircle, Target, Lightbulb, Star, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import Autoplay from "embla-carousel-autoplay"

import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../components/ui/carousel";
import { SEO, organizationSchema, localBusinessSchema } from '../components/SEO';


export function HomePage() {
  
  const stats = [
    { icon: Users, label: '50+ Projects', value: 'Completed' },
    { icon: Award, label: '3+ Years', value: 'Experience' },
    { icon: Clock, label: '24/7', value: 'Support' },
    { icon: MapPin, label: 'National', value: 'Presence' },
  ];

  const services = [
    {
      icon: '🏠',
      title: 'Interior Design',
      description: 'Transform spaces with innovative design solutions that blend functionality with aesthetic appeal.',
      features: ['Residential & Commercial Design', 'Space Planning & Layout', 'Custom Furniture Design'],
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMGRlc2lnbiUyMG1vZGVybnxlbnwxfHx8fDE3NTYwMTkxMDN8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      icon: '🏢',
      title: 'Real Estate',
      description: 'Comprehensive real estate services from property acquisition to investment management.',
      features: ['Property Acquisition', 'Investment Consulting', 'Asset Management'],
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsJTIwZXN0YXRlJTIwbW9kZXJufGVufDF8fHx8MTc1NjAxOTEwNHww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      icon: '📐',
      title: 'Construction',
      description: 'Innovative architectural design solutions that combine aesthetic vision with sustainability.',
      features: ['Conceptual Design', 'Structural Engineering', 'Sustainable Design'],
      image: './images/contruction/c2.png'
    },
    {
      icon: '☕',
      title: 'Hospitality',
      description: 'Specialized design and consulting services for hotels, restaurants, and entertainment venues.',
      features: ['Hotel & Resort Design', 'Restaurant Planning', 'Guest Experience'],
      image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbGl0eSUyMGRlc2lnbnxlbnwxfHx8fDE3NTYwMTkxMDV8MA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const portfolioHighlights = [
    {
      title: 'Duplex Design',
      location: 'Ranchi , jharkhand',
      type: 'Architecture & Real Estate',
      image: './images/contruction/c1.png'
    },
    {
      title: 'Interior Design',
      location: 'Ranchi , jharkhand',
      type: 'Interior Design & Architecture',
      image: './images/interior/1.jpeg'
    },
    {
      title: 'Banquet Hall',
      location: 'Ranchi , jharkhand',
      type: 'Hospitality Design',
      image: './images/hosp/bh1.jpeg'
    },
     {
      title: 'Interior Design',
      location: 'Ranchi , jharkhand',
      type: 'Hospitality Design',
      image: './images/interior/19.jpeg'
    },
     {
      title: 'Restaurant Design',
      location: 'Ranchi , jharkhand',
      type: 'Hospitality Design',
      image: './images/hosp/b2.jpg'
    },
     {
      title: 'The Krishna Enclave',
      location: 'Ranchi , jharkhand',
      type: 'Architecture & Real Estate',
      image: './images/real/clubhouse.jpg'
    }
  ];

  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for perfection in every project, delivering results that exceed expectations.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Our integrated approach brings together experts from all divisions.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We embrace cutting-edge technologies and creative approaches.',
    },
  ];

  const testimonials = [
    {
      name: 'Asshish Aggarwal',
      role: 'Jalan Enterprises',
      company: 'Ranchi',
      rating: 5,
      text: 'Hamilton Group transformed our corporate headquarters into a masterpiece. Their attention to detail and innovative design approach exceeded all our expectations.',
      avatar: './images/test/asshish.jpeg'
    },
     {
      name: 'Rajesh Kumar',
      role: 'Homeowner',
      company: 'Ranchi',
      rating: 5,
      text: 'They designed and built my dream home in Ranchi. The interiors are stunning, and the construction quality is top-notch.',
      avatar: '/images/testimonials/rajesh.jpeg'
    },
    {
      name: 'Priya Singh',
      role: 'Restaurant Owner',
      company: 'Ranchi',
      rating: 5,
      text: 'The team created a beautiful interior for my restaurant. Customers love the ambiance and it has boosted my business!',
      avatar: '/images/testimonials/priya.jpeg'
    },
    {
      name: 'Amit Verma',
      role: 'Real Estate Investor',
      company: 'Jharkhand',
      rating: 5,
      text: 'Their real estate consulting helped me acquire the right properties in Ranchi. I’m very happy with the ROI.',
      avatar: '/images/testimonials/amit.jpeg'
    },
    {
      name: 'Neha Sharma',
      role: 'Corporate Client',
      company: 'Ranchi',
      rating: 5,
      text: 'The office space they designed for us is modern, functional, and truly inspiring for our team.',
      avatar: '/images/testimonials/neha.jpeg'
    },
  ];


  return (
    <div>
     <SEO
        title="Home"
        description="Welcome to Hamilton Group — Ranchi's leading name in interior design, real estate, and construction services."
        schemaData={organizationSchema}
      />

    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      {/* Hero Section */}
<section id="home" className="relative min-h-screen">
  {/* Carousel Section */}
  <div className="w-full h-screen">
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      plugins={[Autoplay({ delay: 10000 })]} // 10 secs autoplay
      className="w-full h-full"
    >
      <CarouselContent>
        {[
          "./images/header.jpg",
          "./images/sanjay.jpg",
          "./images/header1.jpg",
        ].map((image, index) => (
          <CarouselItem key={index} className="w-full h-screen">
            <ImageWithFallback
              src={image}
              alt={`Hero Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  </div>

  {/* Text Content Section */}
  <div className="relative bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 text-white py-16 px-4 sm:px-6 lg:px-8">
    <div className="max-w-7xl mx-auto text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-heading text-4xl md:text-6xl font-bold leading-tight mb-8">
          Transforming Spaces Into
          <span className="block text-purple-300 font-accent italic">
            Timeless Elegance
          </span>
        </h1>
        <p className="text-lg md:text-xl mb-10 text-purple-100 leading-relaxed font-light">
          From exquisite interior design to comprehensive real estate solutions,
          architecture innovation, and luxury hospitality – Hamilton Group
          creates spaces that inspire and endure.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 mb-16 justify-center">
          <Link to="/services">
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-lg px-10 py-4 shadow-xl hover:shadow-2xl transition-all duration-200"
            >
              Explore Our Services
              <ArrowRight className="ml-3 h-6 w-6" />
            </Button>
          </Link>
          <Link to="/portfolio">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-purple-700 text-lg px-10 py-4 backdrop-blur-sm bg-white transition-all duration-200"
            >
              View Portfolio
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-10">
        {stats.map((stat, index) => (
          <div key={index} className="text-center group">
            <div className="flex justify-center mb-4">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl group-hover:bg-white/20 transition-all duration-200">
                <stat.icon className="h-8 w-8 text-purple-200" />
              </div>
            </div>
            <div className="text-2xl md:text-3xl font-bold mb-2 font-heading">
              {stat.label}
            </div>
            <div className="text-purple-200 text-lg font-accent">
              {stat.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>



      {/* <section id="home" className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1638885930125-85350348d266?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBpbnRlcmlvciUyMGRlc2lnbiUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzU2MTI4NTU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Luxury modern interior design living room"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 via-purple-800/70 to-purple-900/80"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-4xl">
            <h1 className="font-heading text-5xl md:text-7xl font-bold leading-tight mb-8">
              Transforming Spaces Into
              <span className="block text-purple-300 font-accent italic">
                Timeless Elegance
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-purple-100 leading-relaxed font-light">
              From exquisite interior design to comprehensive real estate solutions, architecture
              innovation, and luxury hospitality - Hamilton Group creates spaces that inspire and
              endure.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 mb-16">
              <Link to="/services">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-lg px-10 py-4 shadow-xl hover:shadow-2xl transition-all duration-200"
                >
                  Explore Our Services
                  <ArrowRight className="ml-3 h-6 w-6" />
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-purple-700  text-lg px-10 py-4 backdrop-blur-sm bg-white transition-all duration-200"
                >
                  View Portfolio
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="flex justify-center mb-4">
                  <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl group-hover:bg-white/20 transition-all duration-200">
                    <stat.icon className="h-8 w-8 text-purple-200" />
                  </div>
                </div>
                <div className="text-2xl md:text-3xl font-bold mb-2 font-heading">{stat.label}</div>
                <div className="text-purple-200 text-lg font-accent">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>   */}

      {/* Services Carousel Section */}
      <section className="py-24 bg-gradient-to-br from-purple-50 via-white to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
              Our Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive solutions across four specialized divisions, delivering excellence from
              concept to completion.
            </p>
          </div>

          <div className="relative px-12">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              plugins={[Autoplay({ delay: 5000 })]}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {services.map((service, index) => (
                  <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/2">
                    <Card className="h-full group hover:shadow-xl transition-all duration-300 border-purple-100 overflow-hidden">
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
                        <h3 className="font-heading text-xl font-semibold mb-3">{service.title}</h3>
                        <p className="text-muted-foreground mb-4">{service.description}</p>
                        <ul className="space-y-1 mb-6">
                          {service.features.map((feature, idx) => (
                            <li
                              key={idx}
                              className="flex items-center text-sm text-muted-foreground"
                            >
                              <CheckCircle className="h-3 w-3 text-green-500 mr-2" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="border-purple-200 hover:bg-purple-50" />
              <CarouselNext className="border-purple-200 hover:bg-purple-50" />
            </Carousel>
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button size="lg">
                View All Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
        {/* About Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-6">
                About Hamilton Group
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Founded with a vision to revolutionize the design and construction industry, 
                Hamilton Group has grown into a comprehensive service provider spanning four 
                key sectors. Our integrated approach allows us to offer seamless solutions 
                from concept to completion.
              </p>

              <div className="space-y-6 mb-8">
                {values.map((value, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-2 rounded-lg flex-shrink-0">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold mb-2">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/about">
                <Button size="lg">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl">
                <ImageWithFallback
                  src="./images/sanjay.jpg"
                  alt="Hamilton Group team meeting"
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1 font-heading">3+</div>
                  <div className="text-sm text-muted-foreground">Years Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-br from-purple-50 via-white to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover why leading businesses and discerning homeowners trust Hamilton Group to
              bring their vision to life with exceptional results.
            </p>
          </div>

          <div className="relative px-12">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              plugins={[Autoplay({ delay: 5000 })]}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {testimonials.map((testimonial, index) => (
                  <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                    <Card className="h-full group hover:shadow-xl transition-all duration-300 border-purple-100 relative overflow-hidden">
                      <div className="absolute top-6 right-6 text-purple-200">
                        <Quote className="h-8 w-8" />
                      </div>
                      <CardContent className="p-8">
                        <div className="flex mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star
                              key={i}
                              className="h-5 w-5 fill-yellow-400 text-yellow-400"
                            />
                          ))}
                        </div>
                        <blockquote className="text-muted-foreground mb-6 leading-relaxed italic">
                          "{testimonial.text}"
                        </blockquote>
                        <div className="flex items-center space-x-4">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                            <AvatarFallback>
                              {testimonial.name.split(" ").map((n) => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-semibold text-foreground font-heading">
                              {testimonial.name}
                            </div>
                            <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                            <div className="text-xs text-purple-600 font-accent">
                              {testimonial.company}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="border-purple-200 hover:bg-purple-50" />
              <CarouselNext className="border-purple-200 hover:bg-purple-50" />
            </Carousel>
          </div>

          <div className="text-center mt-12">
            <Link to="/contact">
              <Button size="lg">
                Share Your Project Vision
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Portfolio Highlights */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore some of our most successful projects that showcase our expertise across all
              four divisions.
            </p>
          </div>

          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[Autoplay({ delay: 5000 })]}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {portfolioHighlights.map((project, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="group hover:shadow-xl transition-all duration-300 border-purple-100 overflow-hidden">
                    <div className="relative h-48 overflow-hidden">
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-6">
                      <Badge
                        variant="outline"
                        className="text-purple-600 border-purple-200 mb-3"
                      >
                        {project.type}
                      </Badge>
                      <h3 className="font-heading font-semibold text-xl mb-2">{project.title}</h3>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 mr-1" />
                        {project.location}
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="border-purple-200 hover:bg-purple-50" />
            <CarouselNext className="border-purple-200 hover:bg-purple-50" />
          </Carousel>

          <div className="text-center mt-12">
            <Link to="/portfolio">
              <Button size="lg">
                View Full Portfolio
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-purple-50 via-white to-indigo-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-6">
            Ready to Transform Your Vision?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let our integrated team of experts bring your project to life with comprehensive
            solutions across all four divisions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800">
                Start Your Project Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/team">
              <Button variant="outline">Meet Our Team</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
    </div>
  );
}
