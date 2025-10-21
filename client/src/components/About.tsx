import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Users, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import teamImage from "@assets/generated_images/RenovArt_team_at_work_b79994e0.png";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { icon: Award, label: "Years of Excellence", value: "15+" },
    { icon: Users, label: "Projects Completed", value: "500+" },
    { icon: CheckCircle2, label: "Satisfied Clients", value: "200+" },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div 
            className="order-2 lg:order-1"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <img
              src={teamImage}
              alt="RenovArt team at work"
              className="rounded-md w-full h-auto shadow-lg"
              data-testid="img-team"
            />
          </motion.div>
          
          <motion.div 
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6" data-testid="text-about-title">
              Crafting Excellence in Port-au-Prince
            </h2>
            <p className="text-base md:text-lg text-muted-foreground mb-6" data-testid="text-about-description">
              RenovArt is a premier renovation firm based in Port-au-Prince, Haiti, dedicated to transforming spaces with creativity and precision. Our team specializes in residential and commercial renovations, bringing your vision to life with exceptional craftsmanship and attention to detail.
            </p>
            <p className="text-base md:text-lg text-muted-foreground mb-8">
              At RenovArt, we believe in enhancing the beauty and functionality of every space, ensuring quality results that stand the test of time. Our commitment to excellence has made us Haiti's trusted partner for transformative renovations.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 md:gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1, ease: "easeOut" }}
                >
                  <Card className="p-4 md:p-6 text-center" data-testid={`card-stat-${index}`}>
                    <stat.icon className="h-6 w-6 md:h-8 md:w-8 mx-auto mb-2 md:mb-3 text-primary" />
                    <div className="text-2xl md:text-3xl font-bold font-heading mb-1" data-testid={`text-stat-value-${index}`}>
                      {stat.value}
                    </div>
                    <div className="text-xs md:text-sm text-muted-foreground" data-testid={`text-stat-label-${index}`}>
                      {stat.label}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
