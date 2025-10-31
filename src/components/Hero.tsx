import { ArrowRight, Users, Award, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  const stats = [
    { icon: Users, label: '100+ Projects', value: 'Completed' },
    { icon: Award, label: '5+ Years', value: 'Experience' },
    { icon: Clock, label: '24/7', value: 'Support' },
    { icon: MapPin, label: 'National', value: 'Presence' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1638885930125-85350348d266?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBpbnRlcmlvciUyMGRlc2lnbiUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzU2MTI4NTU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Luxury modern interior design living room"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 via-purple-800/70 to-purple-900/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-4xl">
          <h1 className="font-heading text-5xl md:text-7xl font-bold leading-tight mb-8">
            Transforming Spaces Into
            <span className="block text-purple-300 font-accent italic">Timeless Elegance</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-purple-100 leading-relaxed font-light">
            From exquisite interior design to comprehensive real estate solutions, architecture innovation, 
            and luxury hospitality - Hamilton Group creates spaces that inspire and endure.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 mb-16">
            <Link to="/services">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-lg px-10 py-4 shadow-xl hover:shadow-2xl transition-all duration-200">
                Explore Our Services
                <ArrowRight className="ml-3 h-6 w-6" />
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-purple-900 text-lg px-10 py-4 backdrop-blur-sm">
                View Portfolio
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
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

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <div className="w-6 h-12 border-2 border-white/50 rounded-full flex justify-center backdrop-blur-sm">
            <div className="w-1 h-4 bg-white/60 rounded-full mt-3"></div>
          </div>
        </div>
      </div>
    </section>
  );
}