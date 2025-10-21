import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import client1Image from "@assets/generated_images/Client_testimonial_portrait_male_62de0632.png";
import client2Image from "@assets/generated_images/Client_testimonial_portrait_female_5c4a378d.png";
import client3Image from "@assets/generated_images/Client_testimonial_couple_portrait_3f1deea0.png";

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const testimonials = [
    {
      name: "Jean-Pierre Laurent",
      role: "Homeowner",
      image: client1Image,
      rating: 5,
      quote: "RenovArt transformed our home beyond our wildest dreams. Their attention to detail and commitment to quality is unmatched in Haiti. Highly recommended!",
    },
    {
      name: "Marie-Claire Dubois",
      role: "Business Owner",
      image: client2Image,
      rating: 5,
      quote: "Our restaurant renovation was completed on time and within budget. The team's professionalism and creativity brought our vision to life perfectly.",
    },
    {
      name: "The Augustin Family",
      role: "Residential Client",
      image: client3Image,
      rating: 5,
      quote: "From initial consultation to final walkthrough, RenovArt exceeded our expectations. They turned our outdated space into a modern masterpiece.",
    },
  ];

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-card" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6" data-testid="text-testimonials-title">
            What Our Clients Say
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-testimonials-subtitle">
            Trusted by 200+ satisfied homeowners and businesses across Haiti
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
            >
              <Card className="hover-elevate transition-all duration-300" data-testid={`card-testimonial-${index}`}>
                <CardContent className="pt-6">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 md:h-5 md:w-5 fill-primary text-primary" data-testid={`icon-star-${index}-${i}`} />
                    ))}
                  </div>
                  <p className="text-sm md:text-base mb-6 text-muted-foreground italic" data-testid={`text-testimonial-quote-${index}`}>
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <Avatar data-testid={`avatar-testimonial-${index}`}>
                      <AvatarImage src={testimonial.image} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-sm md:text-base" data-testid={`text-testimonial-name-${index}`}>
                        {testimonial.name}
                      </div>
                      <div className="text-xs md:text-sm text-muted-foreground" data-testid={`text-testimonial-role-${index}`}>
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
