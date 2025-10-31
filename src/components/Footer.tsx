import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { ScrollArea } from "./ui/scroll-area";
import { useState } from "react";

export function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);
  const services = [
    {
      name: "Interior Design",
      href: "/services/interior-design",
    },
    { name: "Real Estate", href: "/services/real-estate" },
    { name: "Contruction", href: "/services/architecture" },
    { name: "Hospitality", href: "/services/hospitality" },
  ];

  const quickLinks = [
    { name: "About Us", href: "/about" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Our Team", href: "/team" },
    { name: "Contact", href: "/contact" },
  ];

  const socialLinks = [
    {
      icon: Facebook,
      href: "https://www.facebook.com/share/1JzUQ4T8UT/",
      label: "Facebook",
    },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    {
      icon: Instagram,
      href: "https://www.instagram.com/hamilton_consultancy__services?igsh=NzE3ZzJyNGV5emY5",
      label: "Instagram",
    },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <h3 className="text-2xl font-bold mb-2">
                Hamilton Group of Companies
              </h3>
            </div>
            <p className="text-purple-100 mb-6">
              Building excellence across four industries with
              comprehensive solutions and unmatched expertise.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-purple-300" />
                <span className="text-sm">0651 3591562</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-purple-300" />
                <span className="text-sm">
                  hamiltongroup.rnc@gmail.com
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-purple-300" />
                <span className="text-sm">
                  203, Samudra Complex, Circular Road, Lalpur, Ranchi, Jharkhand 834001
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <MessageCircle className="h-4 w-4 text-purple-300" />
                <a
                  href="https://wa.me/9631089486?text=Hi%2C%20I%27m%20interested%20in%20Hamilton%20Group%20services"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-white transition-colors duration-200"
                >
                  WhatsApp: 96310 89486
                </a>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    to={service.href}
                    className="text-purple-200 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-purple-200 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  onClick={() => setPrivacyOpen(true)}
                  className="text-purple-200 hover:text-white transition-colors duration-200 text-sm text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => setTermsOpen(true)}
                  className="text-purple-200 hover:text-white transition-colors duration-200 text-sm text-left"
                >
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="border-t border-purple-400/30 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-4 mb-4 md:mb-0">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors duration-200"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-purple-200">
              <p>
                &copy; 2025 Hamilton Group of Companies. All
                rights reserved.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => setPrivacyOpen(true)}
                  className="hover:text-white transition-colors duration-200"
                >
                  Privacy Policy
                </button>
                <button
                  onClick={() => setTermsOpen(true)}
                  className="hover:text-white transition-colors duration-200"
                >
                  Terms of Service
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      <Dialog open={privacyOpen} onOpenChange={setPrivacyOpen}>
        <DialogContent className="dialog-content-large">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-purple-700">Privacy Policy</DialogTitle>
          </DialogHeader>
          <ScrollArea className="h-[70vh] pr-4">
            <div className="space-y-6 text-sm">
              <div>
                <p className="text-muted-foreground mb-4">
                  <strong>Last updated:</strong> September 2025
                </p>
                <p>
                  Hamilton Group of Companies ("we," "our," or "us") is committed to protecting your privacy. 
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
                  when you visit our website or use our services.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">1. Information We Collect</h3>
                <div className="space-y-2">
                  <p><strong>Personal Information:</strong> When you contact us or request our services, we may collect:</p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li>Name and contact information (email, phone number, address)</li>
                    <li>Project details and requirements</li>
                    <li>Communication preferences</li>
                    <li>Business information for commercial clients</li>
                  </ul>
                  <p><strong>Usage Information:</strong> We automatically collect certain information when you visit our website:</p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li>IP address and browser information</li>
                    <li>Pages visited and time spent on our site</li>
                    <li>Referring website information</li>
                    <li>Device and operating system information</li>
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">2. How We Use Your Information</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>To provide and improve our interior design, real estate, construction, and hospitality services</li>
                  <li>To communicate with you about projects, updates, and service offerings</li>
                  <li>To process inquiries and respond to your requests</li>
                  <li>To send newsletters and marketing communications (with your consent)</li>
                  <li>To analyze website usage and improve user experience</li>
                  <li>To comply with legal obligations and protect our rights</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">3. Information Sharing and Disclosure</h3>
                <p>We do not sell, trade, or otherwise transfer your personal information to third parties except:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>With your explicit consent</li>
                  <li>To trusted service providers who assist in operating our website and conducting business</li>
                  <li>When required by law or to protect our rights and safety</li>
                  <li>In connection with a business transfer or merger</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">4. Data Security</h3>
                <p>
                  We implement appropriate security measures to protect your personal information against 
                  unauthorized access, alteration, disclosure, or destruction. However, no method of 
                  transmission over the internet is 100% secure.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">5. Cookies and Tracking Technologies</h3>
                <p>
                  Our website may use cookies and similar tracking technologies to enhance your experience. 
                  You can control cookie settings through your browser preferences.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">6. Your Rights</h3>
                <p>You have the right to:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Access and update your personal information</li>
                  <li>Request deletion of your data</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Request information about how we use your data</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">7. Third-Party Links</h3>
                <p>
                  Our website may contain links to third-party sites. We are not responsible for the 
                  privacy practices of these external sites.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">8. Changes to This Policy</h3>
                <p>
                  We may update this Privacy Policy from time to time. Changes will be posted on this 
                  page with an updated "Last updated" date.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">9. Contact Us</h3>
                <p>If you have questions about this Privacy Policy, please contact us:</p>
                <div className="mt-2 space-y-1">
                  <p><strong>Email:</strong> hamiltongroup.rnc@gmail.com</p>
                  <p><strong>Phone:</strong> 0651 3591562</p>
                  <p><strong>Address:</strong> 2nd Floor Samundra Complex, Circular Road, Ranchi, Jharkhand</p>
                  <p><strong>WhatsApp:</strong> 96310 89486</p>
                </div>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Terms of Service Modal */}
      <Dialog open={termsOpen} onOpenChange={setTermsOpen}>
        <DialogContent className="dialog-content-large">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-purple-700">Terms of Service</DialogTitle>
          </DialogHeader>
          <ScrollArea className="h-[70vh] pr-4">
            <div className="space-y-6 text-sm">
              <div>
                <p className="text-muted-foreground mb-4">
                  <strong>Last updated:</strong> December 2024
                </p>
                <p>
                  These Terms of Service ("Terms") govern your use of Hamilton Group of Companies' 
                  website and services. By accessing our website or using our services, you agree 
                  to be bound by these Terms.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">1. About Hamilton Group of Companies</h3>
                <p>
                  Hamilton Group of Companies provides professional services in four key areas: 
                  Interior Design, Real Estate, Construction, and Hospitality. We are committed 
                  to delivering excellence across all our service divisions.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">2. Service Agreements</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>All projects require a signed service agreement before commencement</li>
                  <li>Project scope, timelines, and costs will be clearly defined in writing</li>
                  <li>Changes to agreed scope may result in additional charges</li>
                  <li>Payment terms will be specified in individual service agreements</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">3. Client Responsibilities</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Provide accurate and complete information for project requirements</li>
                  <li>Obtain necessary permits and approvals as required</li>
                  <li>Ensure site access and safety compliance</li>
                  <li>Make timely payments according to agreed terms</li>
                  <li>Communicate changes or concerns promptly</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">4. Our Responsibilities</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Deliver services with professional competence and care</li>
                  <li>Maintain confidentiality of client information</li>
                  <li>Provide regular project updates and communication</li>
                  <li>Comply with applicable laws and industry standards</li>
                  <li>Use quality materials and skilled professionals</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">5. Intellectual Property</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Design concepts and plans remain our intellectual property until full payment</li>
                  <li>Clients receive usage rights upon project completion and payment</li>
                  <li>We reserve the right to use project images for marketing purposes</li>
                  <li>Client-provided materials and content remain client property</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">6. Limitation of Liability</h3>
                <p>
                  Our liability is limited to the value of services provided. We are not liable for 
                  indirect, consequential, or punitive damages. Some jurisdictions may not allow 
                  these limitations.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">7. Warranties and Guarantees</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>We warrant our work for the period specified in service agreements</li>
                  <li>Material warranties are provided by manufacturers</li>
                  <li>Warranty does not cover normal wear, misuse, or modifications</li>
                  <li>Warranty claims must be reported promptly in writing</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">8. Termination</h3>
                <p>
                  Either party may terminate services with written notice. Termination terms, 
                  including payment for completed work, will be as specified in service agreements.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">9. Force Majeure</h3>
                <p>
                  We are not liable for delays or inability to perform due to circumstances 
                  beyond our control, including natural disasters, government actions, or 
                  material shortages.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">10. Dispute Resolution</h3>
                <p>
                  Disputes will be resolved through good faith negotiation. If necessary, 
                  disputes will be subject to arbitration or mediation in Ranchi, Jharkhand.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">11. Governing Law</h3>
                <p>
                  These Terms are governed by the laws of India and the state of Jharkhand. 
                  Any legal proceedings will be conducted in Ranchi, Jharkhand.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">12. Website Use</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Use our website lawfully and respectfully</li>
                  <li>Do not attempt to hack or damage our systems</li>
                  <li>Respect intellectual property rights</li>
                  <li>Do not post offensive or inappropriate content</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">13. Changes to Terms</h3>
                <p>
                  We reserve the right to modify these Terms at any time. Changes will be 
                  posted on our website with an updated "Last updated" date.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-purple-700 mb-2">14. Contact Information</h3>
                <p>For questions about these Terms of Service, please contact us:</p>
                <div className="mt-2 space-y-1">
                  <p><strong>Email:</strong> hamiltongroup.rnc@gmail.com</p>
                  <p><strong>Phone:</strong> 0651 3591562</p>
                  <p><strong>Address:</strong> 2nd Floor Samundra Complex, Circular Road, Ranchi, Jharkhand</p>
                  <p><strong>WhatsApp:</strong> 96310 89486</p>
                </div>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="text-purple-800 font-medium">
                  By using our services, you acknowledge that you have read, understood, 
                  and agree to be bound by these Terms of Service.
                </p>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </footer>
  );
}