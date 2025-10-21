import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Home, Building2, Palette } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: Home,
      title: "Residential Renovation",
      description: "Transform your home with our expert residential renovation services. From kitchen and bathroom remodels to complete home makeovers, we bring your dream space to life.",
    },
    {
      icon: Building2,
      title: "Commercial Transformation",
      description: "Elevate your business environment with our commercial renovation expertise. We create functional, attractive spaces that enhance productivity and impress clients.",
    },
    {
      icon: Palette,
      title: "Custom Design Solutions",
      description: "Our talented design team works closely with you to create unique, personalized spaces that reflect your style and meet your specific needs and budget.",
    },
  ];

  return (
    <section id="services" className="py-16 md:py-24 bg-card" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6" data-testid="text-services-title">
            Our Services
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-services-subtitle">
            Comprehensive renovation solutions tailored to your needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
            >
              <Card className="hover-elevate transition-all duration-300 hover:-translate-y-1" data-testid={`card-service-${index}`}>
                <CardHeader>
                  <div className="h-12 w-12 md:h-14 md:w-14 bg-primary/10 rounded-md flex items-center justify-center mb-4">
                    <service.icon className="h-6 w-6 md:h-7 md:w-7 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl md:text-2xl font-semibold" data-testid={`text-service-title-${index}`}>
                    {service.title}
                  </h3>
                </CardHeader>
                <CardContent>
                  <p className="text-sm md:text-base text-muted-foreground" data-testid={`text-service-description-${index}`}>
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
