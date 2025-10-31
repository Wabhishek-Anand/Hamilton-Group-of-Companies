import { ArrowLeft, CheckCircle, Star, Clock, Users, Target, Award, Utensils, X, ArrowLeftCircle, ArrowRightCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { PageHero } from '../../components/PageHero';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

export function HospitalityPage() {
  const [selectedVenue, setSelectedVenue] = useState<{ images: string[], index: number } | null>(null);

  const stats = [
    { number: '50+', label: 'Hospitality Projects' },
    { number: '98%', label: 'Guest Satisfaction' },
    { number: '25+', label: 'Industry Awards' },
    { number: '5+', label: 'Partner Venues' }
  ];

  const venues = [
    {
      title: 'Banquet Hall',
      description:
        'A spacious and elegant banquet hall ideal for weddings, corporate events, and grand celebrations. Conveniently located within Krishna Palace premises.',
      images: [
        '../images/hosp/bh1.jpeg',
        '../images/hosp/bh2.jpeg',
        '../images/hosp/bh3.jpg',
        '../images/hosp/bh4.jpg',
        '../images/hosp/bh5.jpg',
        '../images/hosp/bh6.jpg'

      ]
    },
    {
      title: 'Bollywood Style Restaurant',
      description:
        'A vibrant restaurant designed with a Bollywood theme, offering a unique dining experience with authentic flavors and cinematic ambiance.',
      images: [
        '../images/hosp/b2.jpg',
        '../images/hosp/b1.jpg',
       
      ]
    }
  ];

  // Handle navigation inside modal
  const handlePrev = () => {
    if (selectedVenue) {
      setSelectedVenue({
        ...selectedVenue,
        index:
          (selectedVenue.index - 1 + selectedVenue.images.length) %
          selectedVenue.images.length
      });
    }
  };

  const handleNext = () => {
    if (selectedVenue) {
      setSelectedVenue({
        ...selectedVenue,
        index: (selectedVenue.index + 1) % selectedVenue.images.length
      });
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <PageHero
        title="Hospitality"
        subtitle="Exceptional Guest Experiences"
        description="Create unforgettable hospitality experiences through innovative concepts, exceptional service, and meticulous attention to every detail."
        variant="image"
        backgroundImage="../images/hosp/bh1.jpeg"
        showBackButton
        backTo="/services"
      >
        <div className="flex flex-wrap justify-center gap-6 text-gray-200">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg"
            >
              <div className="font-heading text-2xl font-bold text-white">
                {stat.number}
              </div>
              <div className="text-sm text-purple-200">{stat.label}</div>
            </div>
          ))}
        </div>
      </PageHero>

      {/* Venues Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl mb-4 text-gray-900">
              Our Venues
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover exclusive spaces designed for celebrations and fine
              dining.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {venues.map((venue, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={() =>
                  setSelectedVenue({ images: venue.images, index: 0 })
                }
              >
                <CardContent className="p-0">
                  <ImageWithFallback
                    src={venue.images[0]} // First image as preview
                    alt={venue.title}
                    className="w-full h-64 object-cover  rounded-t-lg"
                  />
                  <div className="p-6">
                    <h3 className="font-heading text-xl mb-2 text-gray-900">
                      {venue.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{venue.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popup Modal with Carousel */}
      {/* Popup Modal with Carousel */}
{selectedVenue && (
  <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
    <div className="relative max-w-4xl w-full mx-4">
      {/* Close button */}
      <button
        className="absolute -top-10 right-0 bg-white rounded-full p-2 shadow-lg z-50"
        onClick={() => setSelectedVenue(null)}
      >
        <X className="w-6 h-6 text-gray-700" />
      </button>

      <div className="relative flex items-center">
        {/* Previous */}
        <button
          onClick={handlePrev}
          className="absolute left-2 bg-white rounded-full p-2 shadow-lg z-40"
        >
          <ArrowLeftCircle className="w-7 h-7 text-gray-700" />
        </button>

        {/* Image */}
        <img
          src={selectedVenue.images[selectedVenue.index]}
          alt="Venue"
          className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
        />

        {/* Next */}
        <button
          onClick={handleNext}
          className="absolute right-2 bg-white rounded-full p-2 shadow-lg z-40"
        >
          <ArrowRightCircle className="w-7 h-7 text-gray-700" />
        </button>
      </div>
    </div>
  </div>
)}


      {/* Process Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-4xl mb-6">
            Ready to Create Exceptional Experiences?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Let's collaborate to develop a hospitality concept that exceeds
            guest expectations and drives lasting success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-white text-purple-700 hover:bg-gray-100">
                Start Your Project
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-purple-700 hover:bg-white/10"
              >
                View Our Venues
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
