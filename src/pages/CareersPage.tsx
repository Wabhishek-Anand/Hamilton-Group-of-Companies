import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
// Remove the import for Dialog components
// import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { MapPin, Clock, DollarSign, Briefcase, Users, Building, Calendar, Send, Upload } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SEO, organizationSchema, localBusinessSchema } from '../components/SEO';
interface Job {
  id: string;
  title: string;
  department: 'Interior Design' | 'Real Estate' | 'Architecture' | 'Hospitality' | 'Retail';
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract';
  experience: string;
  salary: string;
  description: string;
  requirements: string[];
  benefits: string[];
  postedDate: string;
}

const jobOpenings: Job[] = [
  {
    id: '1',
    title: 'Sales Officer',
    department: 'Interior Design',
    location: 'Ranchi, Jharkhand',
    type: 'Full-time',
    experience: '2+ years',
    salary: '1.5lpa - 2.5lpa',
    description: 'We are seeking a talented Sales Officer to join our award-winning design team. You will work on high-end residential and commercial projects, collaborating with clients to create stunning, functional spaces.',
    requirements: [
      'Bachelor\'s degree / Diploma in Interior Design or related field',
      '2+ years of professional interior design experience',

    ],
    benefits: [
      'Travel Allowance',
      'Professional development opportunities',
      'Flexible work arrangements',
      'Performance bonuses'
    ],
    postedDate: '2025-01-08'
  },
  {
    id: '2',
    title: 'Site Supervisor',
    department: 'Real Estate',
    location: 'Ranchi, Jharkhand',
    type: 'Full-time',
    experience: '2+ years',
    salary: '1.3lpa - 2.5lpa',
    description: 'Join our dynamic real estate team and help clients find their dream homes. This role offers excellent growth opportunities and competitive commission structure.',
    requirements: [
      'Valid real estate license',
      '2+ years of sales experience',
      'Strong negotiation skills',
      'Knowledge of local market trends',
      'Excellent interpersonal skills'
    ],
    benefits: [
      'Competitive commission structure',
      'Marketing support',
      'Lead generation assistance',
      'Professional training programs'
    ],
    postedDate: '2025-01-08'
  },
  {
    id: '3',
    title: 'Architect',
    department: 'Architecture',
    location: 'Ranchi, Jharkhand',
    type: 'Full-time',
    experience: '1-3 years',
    salary: '3 lpa - 5lpa',
    description: 'We\'re looking for a creative Architect Head to oversee innovative architectural projects. This is an excellent opportunity for career growth in a collaborative environment.',
    requirements: [
      'Bachelor\'s degree in Architecture',
      '1-3 years of professional experience',
      'Proficiency in Revit, AutoCAD, and 3D modeling software',
      'Strong design sensibility',
      'Team collaboration skills'
    ],
    benefits: [
      'Mentorship program',
      'Continuing education support',
      'Health and dental insurance',
      'Paid time off'
    ],
    postedDate: '2025-01-08'
  },
  {
    id: '4',
    title: 'Civil Engineer',
    department: 'Architecture',
    location: 'Ranchi, Jharkhand',
    type: 'Full-time',
    experience: '2+ years',
    salary: '2lpa - 5lpa',
    description: 'Lead construction projects from concept to completion. Work with clients and subcontractors to ensure high-quality results.',
    requirements: [
      'Bachelor\'s degree in Construction Management or related field',
      '3+ years of project management experience',
      'Experience in hospitality design',
      'Strong organizational skills',
      'PMP certification preferred'
    ],
    benefits: [
      'Travel opportunities',
      'Professional development budget',
      'Health benefits package',
      'Flexible schedule'
    ],
    postedDate: '2025-01-05'
  },
  {
    id: '5',
    title: 'Interior Designer',
    department: 'Interior Design',
    location: 'Ranchi, Jharkhand',
    type: 'Full-time',
    experience: '3+ years',
    salary: '1.8lpa - 3lpa',
    description: 'Lead interior design projects from concept to completion. Collaborate with clients and contractors to create functional and aesthetically pleasing spaces.',
    requirements: [
      'Bachelor\'s degree in Interior Design or related field',
      '3+ years of interior design experience',
      'Proficiency in design software (e.g., AutoCAD, SketchUp)',
      'Strong portfolio showcasing design projects',
      'PMP certification preferred'
    ],
    benefits: [
      'Travel opportunities',
      'Professional development budget',
      'Health benefits package',
      'Flexible schedule'
    ],
    postedDate: '2025-01-05'
  },
  {
    id: '6',
    title: 'Store Manager',
    department: 'Retail',
    location: 'Ranchi, Jharkhand',
    type: 'Full-time',
    experience: '3+ years',
    salary: '1lpa - 3lpa',
    description: 'Oversee daily operations of the store, manage staff, and ensure excellent customer service.',
    requirements: [
      'Bachelor\'s degree in Retail Management or related field',
      '3+ years of retail management experience',
      'Strong leadership skills',
      'Excellent communication and interpersonal skills',
      'PMP certification preferred'
    ],
    benefits: [
      'Travel opportunities',
      'Professional development budget',
      'Health benefits package',
      'Flexible schedule'
    ],
    postedDate: '2025-01-05'
  }
];

export function CareersPage() {
  // These state variables and functions for the form are no longer needed
  // since the form dialog is being removed. You can delete them.
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    position: '',
    coverLetter: '',
    experience: '',
    resume: null as File | null
  });


    

  const getDepartmentColor = (department: string) => {
    switch (department) {
      case 'Interior Design': return 'bg-purple-100 text-purple-800';
      case 'Real Estate': return 'bg-blue-100 text-blue-800';
      case 'Architecture': return 'bg-green-100 text-green-800';
      case 'Hospitality': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      <SEO
        title="Careers at Hamilton Group"
        description="Explore exciting career opportunities at Hamilton Group of Companies."
        schemaData={localBusinessSchema}
      />
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white">
      {/* Hero Section */}
      <PageHero
        title="Join Our Team"
        subtitle="Careers at Hamilton Group"
        description="Build your career with Hamilton Group of Companies and help us create extraordinary spaces and experiences"
        variant="image"
        backgroundImage="https://images.unsplash.com/photo-1629787177096-9fbe3e2ef6f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2UlMjB0ZWFtJTIwY29sbGFib3JhdGlvbnxlbnwxfHx8fDE3NTYyNzM3Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
      >
        <div className="flex flex-wrap justify-center gap-6 text-gray-200">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
            <Users className="w-5 h-5 text-purple-300" />
            <span>Collaborative Team</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
            <Building className="w-5 h-5 text-purple-300" />
            <span>Growth Opportunities</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
            <Briefcase className="w-5 h-5 text-purple-300" />
            <span>Competitive Benefits</span>
          </div>
        </div>
      </PageHero>

      {/* Jobs Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl mb-4 text-gray-900">
              Current Openings
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore exciting career opportunities across our four business divisions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobOpenings.map((job) => (
              <Card key={job.id} className="group hover:shadow-lg transition-all duration-300 border-l-4 border-l-purple-500">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge className={getDepartmentColor(job.department)}>
                      {job.department}
                    </Badge>
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(job.postedDate).toLocaleDateString()}
                    </span>
                  </div>
                  <CardTitle className="font-heading text-xl group-hover:text-purple-600 transition-colors">
                    {job.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    {job.description.substring(0, 100)}...
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      {job.type} • {job.experience}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      ₹ {job.salary}
                    </div>
                  </div>

                  {/* START OF CHANGES: Replacing Dialog with a standard link button */}
                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLScI8GMrfQC6ARXQ9w1jSNn6qsjVLrvgGLH5KinrbloNj8wQWQ/viewform?usp=dialog"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white transition-all duration-200 shadow-md hover:shadow-lg"
                    >
                      View Details & Apply
                    </Button>
                  </a>
                  {/* END OF CHANGES */}

                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Join Us Section */}
      <section className="py-20 bg-gradient-to-r from-purple-900 to-purple-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl mb-4">Why Choose Hamilton Group?</h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Join a company that values innovation, creativity, and professional growth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-xl mb-2">Collaborative Culture</h3>
              <p className="opacity-90">Work with talented professionals across multiple disciplines</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-xl mb-2">Career Growth</h3>
              <p className="opacity-90">Opportunities for advancement and skill development</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-xl mb-2">Diverse Projects</h3>
              <p className="opacity-90">Work on exciting projects across four business divisions</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-xl mb-2">Competitive Benefits</h3>
              <p className="opacity-90">Comprehensive compensation and benefits package</p>
            </div>
          </div>
        </div>
      </section>
    </div>
    </div>
  );
}