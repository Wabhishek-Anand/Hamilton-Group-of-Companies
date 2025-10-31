import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  backgroundImage?: string;
  showBackButton?: boolean;
  backTo?: string;
  children?: React.ReactNode;
  variant?: 'default' | 'gradient' | 'image';
  className?: string;
}

export function PageHero({
  title,
  subtitle,
  description,
  backgroundImage,
  showBackButton = false,
  backTo = '/',
  children,
  variant = 'default',
  className = ''
}: PageHeroProps) {
  const getBackgroundClasses = () => {
    switch (variant) {
      case 'gradient':
        return 'bg-gradient-to-br from-purple-600 to-indigo-700 text-white';
      case 'image':
        return 'bg-gray-900 text-white relative overflow-hidden';
      default:
        return 'bg-gradient-to-br from-purple-50 via-white to-indigo-50';
    }
  };

  const getTextClasses = () => {
    switch (variant) {
      case 'gradient':
        return {
          title: 'text-white',
          subtitle: 'text-purple-100',
          description: 'text-purple-100'
        };
      case 'image':
        return {
          title: 'text-white',
          subtitle: 'text-gray-200',
          description: 'text-gray-200'
        };
      default:
        return {
          title: 'text-gray-900',
          subtitle: 'text-purple-600',
          description: 'text-gray-600'
        };
    }
  };

  const textStyles = getTextClasses();

  return (
    <section className={`relative py-20 lg:py-24 ${getBackgroundClasses()} ${className}`}>
      {/* Background Image Overlay */}
      {variant === 'image' && backgroundImage && (
        <>
          <div className="absolute inset-0 z-0">
            <ImageWithFallback
              src={backgroundImage}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-black/50 z-10"></div>
        </>
      )}

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        {showBackButton && (
          <Link
            to={backTo}
            className={`inline-flex items-center mb-8 transition-colors duration-200 ${
              variant === 'default'
                ? 'text-purple-600 hover:text-purple-700'
                : 'text-purple-200 hover:text-white'
            }`}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
        )}

        {/* Hero Content */}
        <div className="text-center max-w-4xl mx-auto">
          {subtitle && (
            <p className={`font-accent text-lg md:text-xl mb-4 ${textStyles.subtitle}`}>
              {subtitle}
            </p>
          )}
          
          <h1 className={`font-heading text-4xl md:text-5xl lg:text-6xl mb-6 ${textStyles.title}`}>
            {title}
          </h1>
          
          {description && (
            <p className={`text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto mb-8 leading-relaxed ${textStyles.description}`}>
              {description}
            </p>
          )}

          {/* Custom Content */}
          {children && (
            <div className="mt-8">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}