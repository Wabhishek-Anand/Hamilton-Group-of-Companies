import { LinkedinIcon, TwitterIcon, MailIcon } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { motion } from "framer-motion";

export function Team() {
  const teamMembers = [
  // Executive Leadership
   {
    name: 'Ujjwal Kumar',
    role: 'Director (Sales Head)',
    department: 'Executive Leadership',
    bio: 'Ujjwal Kumar is a seasoned professional with 10 years of experience in client handling, team management, business development, dealer management, strategic planning, and market research.',
    avatar: '/images/team/Ujjwal_Kumar.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  {
    name: 'Navendu Anand',
    role: 'Director (Finance)',
    department: 'Executive Leadership',
    bio: 'Navendu brings innovative financial and architectural solutions with a focus on sustainability and efficiency.',
    avatar: '/images/team/Navendu_Anand.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  {
    name: 'Krishna Kumar',
    role: 'Director (Sales)',
    department: 'Executive Leadership',
    bio: 'Krishna drives customer engagement and builds strong client relations to boost real estate sales.',
    avatar: '/images/team/Krishna_Kumar.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
 
  {
    name: 'Shubham Kumar Singh',
    role: 'Director - Construction & Operations',
    department: 'Executive Leadership',
    bio: 'Shubham leverages market insights and strategic partnerships to deliver successful real estate projects.',
    avatar: '/images/team/Shubham_kr_Singh.jpg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
 
  {
    name: 'Gullapalli Shyamu',
    role: 'Executive Director',
    department: 'Executive Leadership',
    bio: 'Shyamu drives the interior and construction team with precision in delivering projects. His blend of Indian and overseas (DUBAI) market experience makes smooth accomplishments of the projects in hand',
    avatar: '/images/team/shyamu.jpg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  {
    name: 'Deepu Dayal',
    role: 'Director (Solar)',
    department: 'Executive Leadership',
    bio: 'Deepu Dayal carries a rich experience in the field of renewal projects, ensuring improvements in urban and rural areas.',
    avatar: '/images/team/deepu.jpg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },

  // admin hr 
   {
    name: 'Manisha Kumari',
    role: 'Admin HR',
    department: 'Administration',
    bio: 'Manisha manages HR functions and ensures smooth administrative processes.',
    avatar: '/images/team/Manisha_ Kumari.jpg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  {
    name: 'Karan Singh',
    role: 'Manager (Office)',
    department: 'Administration',
    bio: 'Karan oversees daily office operations and supports the management team.',
    avatar: '/images/team/Karan_Rajput.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  
  // Construction Team
  {
    name: 'Rishav Kr Sah',
    role: 'Construction Head',
    department: 'Construction Division',
    bio: 'Rishav oversees all construction activities, ensuring quality and timely delivery.',
    avatar: '/images/team/Rishav_kumar_sah.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  {
    name: 'Rohit Kumar',
    role: 'Structural Engineer',
    department: 'Construction Division',
    bio: 'Rohit specializes in post-structure analysis and ensures structural integrity.',
    avatar: '/images/team/rohit.jpg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  {
    name: 'Pawan Kr. Besra',
    role: 'Site Engineer',
    department: 'Construction Division',
    bio: 'Pawan supervises construction sites and coordinates with project teams.',
    avatar: '/images/team/Pawan_Kr_Besra.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  {
    name: 'Prabhat Kumar',
    role: 'Site Engineer',
    department: 'Construction Division',
    bio: 'Prabhat ensures smooth execution of site operations and compliance with safety standards.',
    avatar: '/images/team/Prabhat_Kumar.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  {
    name: 'Pritam Tiwari',
    role: 'Site Engineer',
    department: 'Construction Division',
    bio: 'Pritam is responsible for overseeing on-site construction activities.',
    avatar: '/images/team/Pritam_tiwari.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  {
    name: 'Shivpujan Munda',
    role: 'Site Engineer',
    department: 'Construction Division',
    bio: 'Shivpujan ensures work is executed as per project specifications.',
    avatar: '/images/team/Shivpujan_munda.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  {
    name: 'Ramesh Kr Mahto',
    role: 'Site Engineer',
    department: 'Construction Division',
    bio: 'Ramesh oversees construction operations and quality control.',
    avatar: '/images/team/Ramesh_Kumar.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  
  
  {
    name: 'Uday Kumar',
    role: 'Site Engineer',
    department: 'Construction Division',
    bio: 'Uday manages construction projects ensuring adherence to timelines and budgets.',
    avatar: '/images/team/uday.jpg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },

 

  // Interior Design
   {
    name: 'Chirag Madhogaria',
    role: 'Chief General Manager',
    department: 'Interior Design Division',
    bio: 'Chirag supervises daily site activities and coordinates with the design team.',
    avatar: '/images/team/chirag.jpg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  {
    name: 'Prity Lata',
    role: 'Head Designer',
    department: 'Interior Design Division',
    bio: 'Prity leads the interior design team to create stunning and functional spaces.',
    avatar: '/images/team/Pritylata.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  {
    name: 'Kalam Alam',
    role: 'Interior & Architecture Designer',
    department: 'Interior Design Division',
    bio: 'Kalam integrates architecture and interior design for seamless spaces.',
    avatar: '/images/team/Kalam_Alam.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
    {
    name: 'Sumit Kumar Suman',
    role: 'Interior & Architecture Designer',
    department: 'Interior Design Division',
    bio: 'Sumit specializes in blending aesthetics with practical design.',
    avatar: '/images/team/Sumit_Kumar_Suman.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },

  {
    name: 'Aarti Kumari',
    role: 'Asst. Designer',
    department: 'Interior Design Division',
    bio: 'Aarti contributes creative ideas and supports the interior design team.',
    avatar: '/images/team/Aarti_Kumari.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  {
    name: 'Anjali Kumari',
    role: 'Asst. Designer',
    department: 'Interior Design Division',
    bio: 'Anjali works on developing innovative interior concepts.',
    avatar: '/images/team/Anjali_Kumari.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  {
    name: 'Sagar Pradhan',
    role: 'Asst. Designer',
    department: 'Interior Design Division',
    bio: 'Sagar supports the design team with fresh perspectives and execution.',
    avatar: '/images/team/Sagar_Pradhan.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  

  // Sales
  {
    name: 'Ritik Kumar',
    role: 'Sales Officer',
    department: 'Sales & Marketing',
    bio: 'Ritik drives sales operations with strong client engagement.',
    avatar: '/images/team/Ritik_Kumar.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  {
    name: 'Parmesh Tiwari',
    role: 'Sales Officer',
    department: 'Sales & Marketing',
    bio: 'Parmesh builds strong relationships to boost business growth.',
    avatar: '/images/team/Parmesh_Tiwari.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  {
    name: 'Ram Singh',
    role: 'Sales Officer',
    department: 'Sales & Marketing',
    bio: 'Ram ensures excellent customer support and drives revenue.',
    avatar: '/images/team/Ram_Singh.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
   // Purchase
  {
    name: 'Aditya Raj',
    role: 'Purchase Head',
    department: 'Procurement',
    bio: 'Aditya manages procurement strategies ensuring cost-effective sourcing of materials.',
    avatar: '/images/team/Aditya_Raj.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  {name : 'Sagar Kumar',
  role : 'Unit Head',
  department : 'Procurement',
  bio : 'Sagar oversees procurement operations and vendor management.',
  avatar : '/images/team/Sagar_Kumar.jpeg',
  social : { linkedin: '#', twitter: '#', email: '#' }
},

  // Hospitality
  {
    name: 'Bikram Tiwary',
    role: 'Manager - Gulmohar Palace',
    department: 'Hospitality Division',
    bio: 'Bikram manages event operations ensuring memorable experiences.',
    avatar: '/images/team/bikram.jpg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  {
    name: 'Nagendra Singh',
    role: 'Driver',
    department: 'Hospitality Division',
    bio: 'Nagendra ensures safe and reliable transportation for clients.',
    avatar: '/images/team/Nagendra_Kumar_ Singh.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },
  {
    name: 'Md Arshad Alam',
    role: 'Driver',
    department: 'Hospitality Division',
    bio: 'Arshad provides professional and timely driving services.',
    avatar: '/images/team/MD_Arshad_Alam.jpeg',
    social: { linkedin: '#', twitter: '#', email: '#' }
  },

  
  
  
];

  // Group team by department
  const groupedByDept = teamMembers.reduce((acc, member) => {
    if (!acc[member.department]) acc[member.department] = [];
    acc[member.department].push(member);
    return acc;
  }, {} as Record<string, typeof teamMembers>);

  const getDepartmentColor = (department: string) => {
    const colors: { [key: string]: string } = {
      "Executive Leadership": "bg-purple-100 text-purple-700",
      "Construction Division": "bg-blue-100 text-blue-700",
      "Interior Design Division": "bg-pink-100 text-pink-700",
      "Real Estate Division": "bg-green-100 text-green-700",
      "Hospitality Division": "bg-orange-100 text-orange-700",
      "Administration": "bg-indigo-100 text-indigo-700",
      "Procurement": "bg-yellow-100 text-yellow-700",
      "Sales & Marketing": "bg-red-100 text-red-700",
    };
    return colors[department] || "bg-gray-100 text-gray-700";
  };

  return (
    <section className="py-24 bg-gradient-to-br from-purple-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Title */}
        <div className="text-center mb-20">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4 ">
            Meet Our Incredible Team
            <span className="absolute left-1/2 -bottom-2 w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 transform -translate-x-1/2 rounded-full"></span>
          </h2>
          <p className="text-lg text-gray-600 mt-6 max-w-3xl mx-auto relative-inline-block">
            A diverse team of experts across multiple divisions, working together
            to turn visions into extraordinary realities.
          </p>
        </div>

        {/* Render each department */}
        {Object.entries(groupedByDept).map(([department, members], deptIndex) => (
          <div
  key={deptIndex}
  className="mb-20"
>
  <h3 className="text-3xl font-bold text-center mb-12 text-primary">
    {department}
  </h3>

  {/* Force 3 cards in a row */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
    {members.map((member, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <Card className="group relative hover:shadow-2xl hover:-translate-y-2 transform transition-all duration-500 border border-purple-100 overflow-hidden rounded-2xl bg-white/70 backdrop-blur-sm">
          
          {/* Top Image */}
          <div className="flex justify-center mt-8">
            <img
              src={member.avatar}
              alt={member.name}
              className="w-32 h-32 object-contain object-center rounded-full border-4 border-purple-200 shadow-lg group-hover:scale-110 transition-transform duration-500"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "https://source.unsplash.com/featured/?portrait";
              }}
            />
          </div>

          <CardContent className="p-8 text-center">
            <Badge className={`${getDepartmentColor(member.department)} mb-4`}>
              {member.department}
            </Badge>
            <h4 className="font-bold text-xl mb-2 text-gray-900">
              {member.name}
            </h4>
            <p className="text-primary font-medium mb-3">{member.role}</p>
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              {member.bio}
            </p>

            {/* Socials */}
            <div className="flex justify-center space-x-4">
              <Button
                size="sm"
                variant="secondary"
                className="bg-white shadow hover:bg-gray-100 p-2 h-10 w-10 rounded-full"
              >
                <LinkedinIcon className="h-5 w-5 text-primary" />
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="bg-white shadow hover:bg-gray-100 p-2 h-10 w-10 rounded-full"
              >
                <TwitterIcon className="h-5 w-5 text-primary" />
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="bg-white shadow hover:bg-gray-100 p-2 h-10 w-10 rounded-full"
              >
                <MailIcon className="h-5 w-5 text-primary" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    ))}
  </div>
</div>

        ))}

        {/* CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-semibold mb-4">
            Ready to Work With Our Team?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Get in touch with our experts to discuss how we can bring your vision
            to life across any of our divisions.
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 py-3 rounded-full shadow-lg"
          >
            Start Your Project Today
          </Button>
        </div>
      </div>
    </section>
  );
}
