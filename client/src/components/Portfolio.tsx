import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import kitchenImage from "@assets/generated_images/Modern_kitchen_renovation_showcase_28f72148.png";
import officeImage from "@assets/generated_images/Commercial_office_renovation_project_658fe431.png";
import patioImage from "@assets/generated_images/Outdoor_patio_transformation_bde4d12c.png";
import bathroomImage from "@assets/generated_images/Luxury_bathroom_renovation_7ed61c6f.png";
import restaurantImage from "@assets/generated_images/Restaurant_commercial_renovation_606e6e43.png";
import bedroomImage from "@assets/generated_images/Modern_bedroom_renovation_96d6f311.png";

export default function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState<"all" | "residential" | "commercial">("all");

  const projects = [
    {
      image: kitchenImage,
      title: "Modern Kitchen Transformation",
      category: "residential" as const,
      description: "Complete kitchen renovation with custom cabinetry and premium finishes",
    },
    {
      image: officeImage,
      title: "Corporate Office Redesign",
      category: "commercial" as const,
      description: "Contemporary workspace with open floor plan and modern amenities",
    },
    {
      image: patioImage,
      title: "Outdoor Living Space",
      category: "residential" as const,
      description: "Elegant patio transformation with tropical landscaping",
    },
    {
      image: bathroomImage,
      title: "Luxury Master Bathroom",
      category: "residential" as const,
      description: "Spa-inspired bathroom with premium fixtures and marble finishes",
    },
    {
      image: restaurantImage,
      title: "Restaurant Interior",
      category: "commercial" as const,
      description: "Sophisticated dining space with ambient lighting and elegant design",
    },
    {
      image: bedroomImage,
      title: "Contemporary Bedroom",
      category: "residential" as const,
      description: "Serene bedroom retreat with modern aesthetics and natural lighting",
    },
  ];

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-16 md:py-24 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6" data-testid="text-portfolio-title">
            Our Portfolio
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8" data-testid="text-portfolio-subtitle">
            Explore our showcase of transformative renovation projects
          </p>

          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            <Button
              variant={filter === "all" ? "default" : "outline"}
              onClick={() => setFilter("all")}
              data-testid="button-filter-all"
            >
              All Projects
            </Button>
            <Button
              variant={filter === "residential" ? "default" : "outline"}
              onClick={() => setFilter("residential")}
              data-testid="button-filter-residential"
            >
              Residential
            </Button>
            <Button
              variant={filter === "commercial" ? "default" : "outline"}
              onClick={() => setFilter("commercial")}
              data-testid="button-filter-commercial"
            >
              Commercial
            </Button>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
            >
              <Card className="overflow-hidden hover-elevate transition-all duration-300 hover:-translate-y-1" data-testid={`card-project-${index}`}>
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    data-testid={`img-project-${index}`}
                  />
                </div>
                <div className="p-4 md:p-6">
                  <h3 className="font-heading text-lg md:text-xl font-semibold mb-2" data-testid={`text-project-title-${index}`}>
                    {project.title}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground" data-testid={`text-project-description-${index}`}>
                    {project.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
