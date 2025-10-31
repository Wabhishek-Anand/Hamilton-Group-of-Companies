# Hamilton Group of Companies - PHP Website

A complete PHP conversion of the Hamilton Group business website featuring four specialized divisions: Interior Design, Real Estate, Architecture, and Hospitality.

## Features

- **Responsive Design**: Mobile-first approach using Tailwind CSS
- **Purple Theme**: Light purple color scheme matching brand requirements
- **Multi-page Navigation**: Clean PHP routing system
- **Contact Form**: Functional contact form with PHP processing
- **Newsletter Signup**: Email subscription functionality
- **Portfolio Filtering**: JavaScript-powered portfolio filtering
- **Team Showcase**: Professional team member profiles
- **Client Testimonials**: Customer reviews and ratings
- **Modern UI Components**: Cards, buttons, forms with Tailwind styling

## File Structure

```
/
├── index.php                 # Main entry point with routing
├── contact_handler.php       # Contact form processing
├── newsletter.php           # Newsletter subscription handler
├── README.md               # This file
├── includes/               # Reusable components
│   ├── header.php         # Site header and navigation
│   ├── footer.php         # Site footer
│   ├── services.php       # Services section
│   ├── about.php          # About section
│   ├── portfolio.php      # Portfolio section
│   ├── team.php           # Team section
│   ├── testimonials.php   # Testimonials section
│   └── contact.php        # Contact section
├── pages/                 # Individual page content
│   ├── home.php           # Homepage with all sections
│   ├── services.php       # Detailed services page
│   ├── about.php          # About page
│   ├── portfolio.php      # Portfolio page
│   ├── team.php           # Team page
│   └── contact.php        # Contact page
├── js/                    # JavaScript files
│   └── main.js            # Main JS functionality
└── styles/                # CSS files
    └── globals.css        # Tailwind CSS and custom styles
```

## Setup Instructions

1. **Server Requirements**:
   - PHP 7.4 or higher
   - Web server (Apache/Nginx)
   - Modern browser support

2. **Installation**:
   - Upload all files to your web server
   - Ensure PHP has write permissions for form handling
   - Configure contact form email settings in `contact_handler.php`

3. **Customization**:
   - Update contact information in includes/footer.php
   - Modify team member details in includes/team.php
   - Replace placeholder images with actual company photos
   - Configure actual email handling in contact_handler.php

## Navigation

The website uses a simple PHP routing system with GET parameters:
- `index.php` - Homepage
- `index.php?page=services` - Services page
- `index.php?page=about` - About page
- `index.php?page=portfolio` - Portfolio page
- `index.php?page=team` - Team page
- `index.php?page=contact` - Contact page

## Styling

- **Framework**: Tailwind CSS (loaded via CDN)
- **Icons**: Font Awesome 6.4.0
- **Theme**: Purple-based color scheme
- **Typography**: Default Tailwind fonts with custom sizing
- **Responsive**: Mobile-first responsive design

## Form Handling

### Contact Form
- Processes submissions via `contact_handler.php`
- Includes form validation and sanitization
- Success/error messaging
- Email notification system (requires configuration)

### Newsletter
- Handles subscriptions via `newsletter.php`
- Email validation
- Success feedback to users

## JavaScript Features

- Mobile menu toggle
- Smooth scrolling
- Portfolio filtering
- Form enhancements
- Notification system
- Image lazy loading

## Browser Support

- Chrome 70+
- Firefox 70+
- Safari 12+
- Edge 79+

## Performance

- Optimized images via Unsplash CDN
- Minimal JavaScript dependencies
- CSS delivered via CDN
- Clean, semantic HTML structure

## Security

- Form input sanitization
- SQL injection prevention (prepared statements recommended)
- CSRF protection recommended for production
- Input validation on both client and server side

## License

© 2024 Hamilton Group of Companies. All rights reserved.
```