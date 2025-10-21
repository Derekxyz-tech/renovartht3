import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Luxury_renovated_living_room_hero_571caadf.png";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-[70vh] md:h-[85vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
        data-testid="img-hero-background"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-4 md:mb-6" data-testid="text-hero-title">
          Transform Your Space with RenovArt
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-primary-foreground/95 mb-8 md:mb-10 max-w-3xl mx-auto" data-testid="text-hero-subtitle">
          Haiti's premier renovation firm bringing exceptional craftsmanship and creative vision to every project in Port-au-Prince
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            onClick={() => scrollToSection("portfolio")}
            className="w-full sm:w-auto text-base md:text-lg px-6 md:px-8"
            data-testid="button-view-portfolio"
          >
            View Our Portfolio
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("contact")}
            className="w-full sm:w-auto text-base md:text-lg px-6 md:px-8 bg-background/20 backdrop-blur-sm border-primary-foreground/30 text-primary-foreground hover:bg-background/30"
            data-testid="button-contact-us"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
