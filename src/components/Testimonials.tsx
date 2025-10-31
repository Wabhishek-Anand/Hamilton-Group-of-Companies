import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Robert Chen',
      company: 'Chen Industries',
      role: 'CEO',
      service: 'Architecture & Real Estate',
      rating: 5,
      content: 'Hamilton Group delivered our corporate headquarters beyond expectations. Their integrated approach across architecture and real estate made the entire process seamless. The attention to detail and innovative design has truly transformed our workspace.',
      avatar: 'https://images.unsplash.com/photo-1723537742563-15c3d351dbf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0JTIwbWFufGVufDF8fHx8MTc1NjAxOTY2MXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Sarah Martinez',
      company: 'Luxury Living Properties',
      role: 'Property Developer',
      service: 'Interior Design & Real Estate',
      rating: 5,
      content: 'Working with Hamilton Group on our luxury residential project was exceptional. Their interior design team created stunning spaces while their real estate expertise ensured maximum market appeal. Sales exceeded projections by 40%.',
      avatar: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0JTIwd29tYW58ZW58MXx8fHwxNzU2MDE5NjYxfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Marcus Johnson',
      company: 'Grand Vista Resort',
      role: 'General Manager',
      service: 'Hospitality Design',
      rating: 5,
      content: 'Hamilton Group transformed our resort with their hospitality expertise. Guest satisfaction scores increased by 35% after the renovation. Their understanding of both aesthetics and operational efficiency is unmatched in the industry.',
      avatar: 'https://images.unsplash.com/photo-1543132220-7bc04a0e790a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGV4ZWN1dGl2ZSUyMG1hbiUyMHN1aXQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTYwMTk2NjV8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Lisa Park',
      company: 'Park Family Estate',
      role: 'Homeowner',
      service: 'Interior Design & Architecture',
      rating: 5,
      content: 'From concept to completion, Hamilton Group exceeded every expectation. Their architectural vision combined with exquisite interior design created our dream home. The project was completed on time and within budget.',
      avatar: 'https://images.unsplash.com/photo-1628657485319-5865d0f2791d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxidXNpbmVzcyUyMGV4ZWN1dGl2ZSUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU1OTcyNTg3fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Ahmed Al-Rashid',
      company: 'Skyline Developments',
      role: 'Development Director',
      service: 'All Four Divisions',
      rating: 5,
      content: 'Hamilton Group is our go-to partner for complex mixed-use developments. Their ability to seamlessly integrate all four divisions - architecture, interior design, real estate, and hospitality - is what sets them apart. True one-stop excellence.',
      avatar: 'https://images.unsplash.com/photo-1650784854945-264d5b0b6b07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0JTIwZGl2ZXJzZXxlbnwxfHx8fDE3NTYwMTk2NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Jennifer Walsh',
      company: 'Walsh Commercial Group',
      role: 'Managing Partner',
      service: 'Real Estate & Architecture',
      rating: 5,
      content: 'Professional, innovative, and results-driven. Hamilton Group helped us acquire and redesign our office portfolio. Their market knowledge in real estate combined with architectural expertise delivered exceptional ROI.',
      avatar: 'https://images.unsplash.com/photo-1581674662583-5e89b374fae6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhcmNoaXRlY3QlMjBlbmdpbmVlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc1NjAxOTY2NXww&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-purple-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Client Testimonials
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients say about their 
            experience working with Hamilton Group across our four specialized divisions.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative px-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
              slidesToScroll: 1,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="h-full group hover:shadow-xl transition-all duration-300 border-purple-100 relative overflow-hidden">
                    {/* Quote decoration */}
                    <div className="absolute top-4 right-4 text-purple-100 opacity-50">
                      <Quote className="h-8 w-8" />
                    </div>

                    <CardContent className="p-6 h-full flex flex-col">
                      {/* Rating */}
                      <div className="flex items-center mb-4">
                        {renderStars(testimonial.rating)}
                      </div>

                      {/* Service badge */}
                      <div className="mb-4">
                        <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
                          {testimonial.service}
                        </span>
                      </div>

                      {/* Content */}
                      <blockquote className="text-muted-foreground mb-6 leading-relaxed flex-grow">
                        "{testimonial.content}"
                      </blockquote>

                      {/* Author */}
                      <div className="flex items-center space-x-3 mt-auto">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                          <AvatarFallback>
                            {testimonial.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-semibold text-foreground">{testimonial.name}</div>
                          <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                          <div className="text-xs text-primary font-medium">{testimonial.company}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="border-purple-200 hover:bg-purple-50 hover:border-purple-300" />
            <CarouselNext className="border-purple-200 hover:bg-purple-50 hover:border-purple-300" />
          </Carousel>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: Math.ceil(testimonials.length / 3) }, (_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-purple-200 hover:bg-purple-400 transition-colors cursor-pointer"
            />
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">98%</div>
            <div className="text-sm text-muted-foreground">Client Satisfaction</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">500+</div>
            <div className="text-sm text-muted-foreground">Projects Completed</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">4.9</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">15+</div>
            <div className="text-sm text-muted-foreground">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
}