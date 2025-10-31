import { useState } from 'react';
import { Menu, X, Home, Briefcase, Users, FolderOpen, Phone, Info, Building2 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'About', href: '/about', icon: Info },
     { name: 'Team', href: '/team', icon: Users },
    { name: 'Services', href: '/services', icon: Briefcase },    
    { name: 'Portfolio', href: '/portfolio', icon: FolderOpen },
    { name: 'Careers', href: '/careers', icon: Building2 },
    { name: 'Contact', href: '/contact', icon: Phone },
  ];

  const isActive = (href: string) => {
    if (href === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md border-b border-purple-100 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-4 flex-shrink-0 group">
            {/* Logo Placeholder - Replace with actual logo */}
            <img className="logo-placeholder w-16 h-16 text-sm" src='../images/logo.png' alt='Logo' />
            <div className="flex flex-col leading-tight pr-4">
              <h1 className="text-2xl font-bold text-Black group-hover:text-purple-600 transition-colors duration-200">
                Hamilton 
              </h1>
              <p className="text-xs text-black">Group of Companies</p>
            </div>

          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-10">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`nav-link flex items-center space-x-2 text-lg transition-all duration-200 relative group ${
                  isActive(item.href)
                    ? 'text-primary font-semibold'
                    : 'text-gray-700 hover:text-primary font-medium'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.name}</span>
                {/* Active indicator */}
                <div className={`absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-600 to-purple-700 transform transition-all duration-200 ${
                  isActive(item.href) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`} />
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link to="/contact">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-lg hover:shadow-xl transition-all duration-200 text-lg px-8 py-3"
              >
                Get Quote
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="lg"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-primary"
            >
              {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-4 pb-6 space-y-3 sm:px-3 bg-white/95 backdrop-blur-md border-t border-purple-100 shadow-lg rounded-b-2xl">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-lg transition-all duration-200 ${
                    isActive(item.href)
                      ? 'text-primary font-semibold bg-purple-50 border-l-4 border-primary'
                      : 'text-gray-700 hover:text-primary hover:bg-purple-50 font-medium'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              ))}
              <div className="px-6 py-3">
                <Link to="/contact">
                  <Button 
                    className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-lg py-3"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Get Quote
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}