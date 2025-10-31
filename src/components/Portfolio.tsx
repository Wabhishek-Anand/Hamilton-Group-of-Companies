import { useState, useEffect } from "react";
import {
  X,
  ArrowLeftCircle,
  ArrowRightCircle,
} from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Portfolio() {
  


const departments = [
    {
      title: "Interior Design",
      description:
        "A spacious and elegant banquet hall ideal for weddings, corporate events, and grand celebrations. Conveniently located within Krishna Palace premises.",
      images: [
        "../images/interior/1.jpeg",
        "../images/interior/2.jpg",
        "../images/interior/3.jpeg",
        "../images/interior/4.jpg",
        "../images/interior/5.jpeg",
        "../images/interior/6.jpeg",
        "../images/interior/7.jpg",
        "../images/interior/8.jpeg",
        "../images/interior/9.jpeg",
        "../images/interior/10.jpeg",
        "../images/interior/11.jpeg",
        "../images/interior/12.jpeg",
        "../images/interior/13.jpeg",
        "../images/interior/14.jpeg",
        "../images/interior/15.jpeg",
        "../images/interior/16.jpeg",
        "../images/interior/17.jpeg",
        "../images/interior/18.jpeg",
        "../images/interior/19.jpeg",
        
      ],
    },
    {
      title: "Real-Estate Development",
      description:
        "Premium real estate development with cutting-edge architecture and modern planning.",
      images: ["../images/real/clubhouse.jpg", 
        "../images/real/entry.png",
        "../images/real/p1.png",
        "../images/real/park.jpg",
        "../images/real/temple.jpg",
        "../images/real/real1.jpg",
        "../images/real/real.jpg"
      ],

    },
    {
      title: "Hospitality",
      description:
        "A vibrant restaurant designed with a Bollywood theme, offering a unique dining experience with authentic flavors and cinematic ambiance.",
      images: [
        "../images/hosp/hosp.jpg",
        "../images/hosp/hosp1.jpg",
        "../images/hosp/bh1.jpeg",
         "../images/hosp/b1.jpg",
          "../images/hosp/b2.jpg",
          "../images/hosp/bh2.jpeg",
          "../images/hosp/bh3.jpg",
          "../images/hosp/bh4.jpg",
          "../images/hosp/bh5.jpg",
          "../images/hosp/bh6.jpg"

        ],
    },
    {
      title: "Construction",
      description:
        "Innovative construction projects with sustainable practices and smart technology.",
      images: [
        "../images/contruction/c1.png",
        "../images/contruction/c2.png",
        "../images/contruction/c3.jpg",
        "../images/contruction/c4.jpeg",
        "../images/contruction/c5.jpeg",
        "../images/contruction/c6.jpeg",
        ],
    },
    {
      title: "Company Events",
      description:
        "Corporate gatherings and celebrations organized with elegance and professionalism.",
      images: [
        "../images/events/1.jpg",
        "../images/events/2.jpg",
        "../images/events/3.jpg",
        "../images/events/34.jpg",
        "../images/events/4.jpg",
        "../images/events/e1.jpg",
         "../images/events/e2.jpg",
          "../images/events/e3.jpg",
          "../images/events/e4.jpg",
        ],
    },
    {
      title: "Team Meetings",
      description:
        "Modern team meeting spaces designed for collaboration and productivity.",
      images: ["../images/meet/m.jpg",
        "../images/meet/m1.jpg",
         "../images/meet/m2.jpg",
         "../images/meet/m3.jpg",
         "../images/meet/m4.jpg"
        ],
    },
  ];

  const [selectedDept, setSelectedDept] = useState<null | {
    images: string[];
    index: number;
  }>(null);

  // Prev / Next handlers
  const handlePrev = () => {
    if (selectedDept) {
      const newIndex =
        (selectedDept.index - 1 + selectedDept.images.length) %
        selectedDept.images.length;
      setSelectedDept({ ...selectedDept, index: newIndex });
    }
  };

  const handleNext = () => {
    if (selectedDept) {
      const newIndex = (selectedDept.index + 1) % selectedDept.images.length;
      setSelectedDept({ ...selectedDept, index: newIndex });
    }
  };

  // Close modal with ESC key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedDept(null);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    if (selectedDept) {
      document.body.style.overflow = "hidden"; // prevent background scroll
      window.addEventListener("keydown", handleKey);
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "auto";
    };
  }, [selectedDept]);

  return (
    <section id="portfolio" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Our Portfolio
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our diverse portfolio showcasing our commitment to
            excellence and innovation.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {departments.map((de, index) => (
            <Card
              key={index}
              className="hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedDept({ images: de.images, index: 0 })}
            >
              <CardContent className="p-0">
                <ImageWithFallback
                  src={de.images[0]}
                  alt={de.title}
                  className="w-full h-64 object-cover rounded-t-lg"
                />
                <div className="p-6">
                  <h3 className="font-heading text-xl mb-2 text-gray-900">
                    {de.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{de.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Popup Modal */}
      {selectedDept && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 animate-fadeIn"
          onClick={() => setSelectedDept(null)} // click outside closes
        >
          <div
            className="relative max-w-4xl w-full mx-4 bg-white/5 rounded-lg p-4 animate-scaleIn"
            onClick={(e) => e.stopPropagation()} // prevent close on content click
          >
            {/* Close */}
            <button
              className="absolute -top-10 right-0 bg-white rounded-full p-2 shadow-lg z-50"
              onClick={() => setSelectedDept(null)}
            >
              <X className="w-6 h-6 text-gray-700" />
            </button>

            <div className="relative flex items-center">
              {/* Prev */}
              <button
                onClick={handlePrev}
                className="absolute left-2 bg-white rounded-full p-2 shadow-lg z-40"
              >
                <ArrowLeftCircle className="w-7 h-7 text-gray-700" />
              </button>

              {/* Image */}
              <img
                src={selectedDept.images[selectedDept.index]}
                alt="Portfolio item"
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

            {/* Progress indicators */}
            <div className="flex justify-center mt-4 space-x-2">
              {selectedDept.images.map((_, i) => (
                <span
                  key={i}
                  className={`w-3 h-3 rounded-full ${
                    i === selectedDept.index
                      ? "bg-primary"
                      : "bg-gray-400 opacity-50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}










