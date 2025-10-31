import { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Quote } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";

export function About() {
  const [expandedId, setExpandedId] = useState<null | number>(null);
  const [isChairmanExpanded, setIsChairmanExpanded] = useState(false);

  const directors = [
    {
      id: 1,
      name: "Ujjwal Kumar",
      role: "Director (Sales Head)",
      department: "Interior Design Division",
      shortBio:
        "Ujjwal Kumar is a seasoned professional with 10 years of experience in client handling, team management, business development, dealer management, strategic planning, and market research.",
      fullBio: `Ujjwal Kumar is a professional with ten years of experience, having an expertise in client handling, team management, business development ,dealer management, strategic planning and market research.

A graduate with B Tech and Masters in Business Administration, he has been able to showcase the efficiency in meeting the sales targets, revenue generation, sales data analysis, and implementing the know-how on these data in his previous stint of professional career, which included:

* Mechanical equipment sales
* Telecom sector sales planning and distribution
* Real Estate – properties and interior decoration.

He is having a strong strategic planning and implementation approach for the team and a timeline centric delivery approach in business management. He is able to put in his skill set in deriving benefits for the company and the customers and the associated end users.`,
      image: "/images/team/Ujjwal_Kumar.jpeg",
    },
    {
      id: 2,
      name: "Navendu Anand",
      role: "Director (Finance)",
      department: "Architecture Division",
      shortBio:
        "Finance leader ensuring stability and smart planning in architecture-linked projects at Hamilton Group.",
      fullBio: `Navendu Anand brings strong financial acumen and strategic thinking to Hamilton Group. 
With years of experience in finance management and architecture-linked projects, he ensures financial stability, transparency, 
and smart planning in every project handled by the Architecture Division.`,
      image: "/images/team/Navendu_Anand.jpeg",
    },
    {
      id: 3,
      name: "Krishna Kumar",
      role: "Director (Sales)",
      department: "Real Estate Division",
      shortBio:
        "Electrical infrastructure specialist with 8+ years private sector and 3 years government projects experience.",
      fullBio: 'Krishna Kumar is an experienced Electrical Engineer with over 8 years in electrical infrastructure and 3 years on government projects. He has led diverse projects across manufacturing, commercial, and public sectors, specializing in the design, implementation, and maintenance of sustainable electrical systems. Known for his innovative approach and passion for mentorship, he continues to contribute to advancing electrical engineering and nurturing future talent.',
      image: "/images/team/Krishna_Kumar.jpeg",
    },
    {
      id: 4,
      name: "Shubham Kumar Singh",
      role: "Director - Construction & Operations",
      department: "Real Estate Division",
      shortBio:
        "Shubham Kumar Singh is a Civil Engineer with 5 years of experience in infrastructure and construction project management. He has worked with leading firms, including Afcons Infrastructure on the Delhi Metro Rail Corporation project, gaining expertise in tunneling technologies, structural systems, and site execution.",
      fullBio: `Shubham Kumar Singh is a Civil Engineer with 5 years of professional experience in infrastructure development and construction project management. He holds a B.Tech in Civil Engineering (Honours) with specialization in Construction, Planning, and Management, along with a Master’s in Human Resource and Finance Management, giving him a unique blend of technical and managerial expertise.
He began his career with industrial training at NTPC, gaining hands-on exposure to large-scale building projects. Shubham has since worked with leading infrastructure firms, including Kalpataru Power Transmission Limited (KPTL) on major railway projects and Afcons Infrastructure Limited on the prestigious Delhi Metro Rail Corporation (DMRC) project, where he served as Site In-Charge for underground station construction.
His technical expertise spans tunneling technologies (TBM, NATM, Cut & Cover), diaphragm wall construction, and advanced slab techniques, along with proficiency in software such as AutoCAD 3D, Staad Pro, Revit, and Primavera.
With a strong foundation in engineering and management, Shubham has demonstrated excellence in leading site operations, ensuring quality control, coordinating multidisciplinary teams, and driving timely project execution.`,
      image: "/images/team/Shubham_kr_Singh.jpg",
    },
    {
      id: 5,
      name: "Gullapalli Shyamu",
      role: "Executive Director",
      department: "Interior Design & Construction Division",
      shortBio:
        "Shyamu drives the interior and construction team with precision in delivering projects. His blend of Indian and overseas (DUBAI) market experience makes smooth accomplishments of the projects in hand",
      fullBio: `Shyamu drives the interior and construction team with precision in delivering projects. His blend of Indian and overseas (DUBAI) market experience makes smooth accomplishments of the projects in hand`,
      image: "/images/team/shyamu.jpg",
    },
    {
      id: 6,
      name: "Deepu Dayal",
      role: "Director (Solar)",
      department: "Executive Leadership",
      shortBio:
        "Deepu Dayal carries a rich experience in the field of renewal projects, ensuring improvements in urban and rural areas, focusing on upgradation of infrastructure, through sustainability and environment friendly solutions.",
      fullBio: `Deepu Dayal, a seasoned professional with extensive experience in renewal projects, is dedicated to enhancing both urban and rural areas. His expertise lies in upgrading infrastructure with a strong emphasis on sustainability and environmentally friendly solutions.`,
      image: "/images/team/deepu.jpg",
    },
  ];

  const chairman = {
    shortBio:
      "When I founded Hamilton Group of Companies 3 years ago, I envisioned a group that would redefine excellence in the design, construction and real estate industries. Today, I am proud to see that vision come to life through our integrated approach across four specialized divisions. Our commitment to innovation, sustainability, and client satisfaction remains unwavering as we continue to build a legacy of exceptional projects that stand the test of time.",
    fullBio: `Sidharatha Pathak, a highly experienced and professionally qualified individual with a rich ten years of experience in real estate deliverables showing architectural competency in interior design and solar power projects.
Graduated from Nagpur University, holding both an M tech and B tech degree, he is having a fair acumen in dealing with customer pain points and rendering hassle free buying and selling in below listed sphere:
- Real Estate
- Interior design
- Solar power projects
In past decade, he has been able to bring smile on 1000 faces by delivering 180 projects in Coal Capital of India .`,
  };

  return (
    <section id="about" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">About Hamilton Group</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Founded in 2023, Hamilton Consultancy and Services specializes in Real Estate, Interiors, and Architecture.
              We focus on efficient designs, “less space – more utilization” concepts, and budget-friendly customizations
              for homes, offices, and commercial spaces. With four distinctive minds, we bring core-competencies in
              <span className="font-semibold"> Township Planning, Interior & Exterior Design, Elevation Drawing, Landscaping, and Renovations.</span>
            </p>

            {/* Vision & Mission */}
            <div className="mb-8 space-y-6">
              <div>
                <h3 className="font-semibold text-xl text-primary mb-2">Vision</h3>
                <p className="text-muted-foreground">
                  To give people abundance and class, ensuring affordability and elegance.
                  <em> “Elegance is a state of mind.”</em>
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-xl text-primary mb-2">Mission</h3>
                <p className="text-muted-foreground">
                  To offer best-in-class solutions in Real Estate and Home Décor with a customer-centric approach.
                  We aspire to deliver hassle-free, one-stop solutions in Real Estate, Interior Decoration, and Architecture—
                  contributing to enhanced quality of life and society as a whole.
                </p>
              </div>
            </div>

            {/* What We Cover */}
            <div className="mb-8">
              <h3 className="font-semibold text-xl text-primary mb-4">What We Aspire & Cover</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Residential accommodations, Penthouses, Duplex, Villas, Apartments, LIG & MIG</li>
                <li>Property – Buy, Sell, Lease</li>
                <li>Décor – Interiors & Exteriors</li>
                <li>Architects – Structural design, Smart space planning, Sustainable building concepts</li>
              </ul>
            </div>
          </div>
          {/* Image */}
          <div className="relative">
            <ImageWithFallback
              src="/images/team/gteam.jpg"
              alt="Hamilton Group team meeting"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>

        {/* Leadership Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4">Leadership Messages</h3>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              A word from our leadership team about our vision, values, and commitment to excellence.
            </p>
          </div>

          {/* Chairman's Desk with in-place expansion */}
          <div className="flex justify-center items-center">
            <Card className="relative overflow-hidden border-purple-100 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="absolute top-6 right-6 text-purple-100">
                <Quote className="h-8 w-8" />
              </div>
              <CardContent className="p-8">
                <div className="flex flex-col items-center text-center mb-6">
                  <ImageWithFallback
                    src="/images/team/Siddhartha_Pathak.jpeg"
                    alt="Chairman Siddhartha Pathak"
                    className="w-24 h-24 rounded-full object-contain border-4 border-purple-200 shadow-xl mb-4 transition-transform duration-300 hover:scale-108"
                  />
                  <h4 className="font-bold text-xl text-primary mb-2">Chairman's Desk</h4>
                  <p className="text-muted-foreground leading-relaxed italic text-center whitespace-pre-line">
                    {isChairmanExpanded ? chairman.fullBio : chairman.shortBio}
                  </p>
                  <button
                    onClick={() => setIsChairmanExpanded(!isChairmanExpanded)}
                    className="text-primary font-semibold underline mt-2"
                  >
                    {isChairmanExpanded ? "Back" : "About the Chairman"}
                  </button>
                  <h5 className="font-semibold text-lg mt-4">Siddhartha Pathak</h5>
                  <p className="text-sm text-muted-foreground">Chairman & Founder</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Directors Section */}
        <section className="py-16 bg-gradient-to-b from-purple-50 to-white">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4 text-center">Our Directors</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {directors.map((d) => (
                <Card
                  key={d.id}
                  className="relative overflow-hidden border-purple-100 shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                  onClick={() => setExpandedId(expandedId === d.id ? null : d.id)}
                >
                  <div className="absolute top-6 right-6 text-purple-100">
                    <Quote className="h-8 w-8" />
                  </div>
                  <CardContent className="p-8">
                    <div className="flex flex-col items-center text-center mb-6">
                      <ImageWithFallback
                        src={d.image}
                        alt={d.name}
                        className="w-32 h-32 rounded-full object-contain border-4 border-purple-100 shadow-lg mb-4"
                      />
                      <h4 className="font-bold text-xl text-primary mb-1">{d.name}</h4>
                      <p className="text-sm text-muted-foreground">{d.role}</p>
                    </div>

                    {/* Bio with in-place expansion */}
                    <p className="text-gray-700 text-sm leading-relaxed mb-4 whitespace-pre-line">
                      {expandedId === d.id ? d.fullBio : d.shortBio}
                    </p>

                    <button
                      onClick={(e) => {
                        e.stopPropagation(); // Prevents the card's onClick from firing
                        setExpandedId(expandedId === d.id ? null : d.id);
                      }}
                      className="text-primary font-semibold underline mt-2"
                    >
                      {expandedId === d.id ? "Read Less" : "Read More"}
                    </button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}