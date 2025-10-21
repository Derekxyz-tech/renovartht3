import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/image_1761088179512.png";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-2">
            <img 
              src={logoImage} 
              alt="RenovArt Logo" 
              className="h-8 md:h-10 w-auto"
              data-testid="img-logo"
            />
          </div>

          <nav className="hidden md:flex items-center gap-1">
            <Button
              variant="ghost"
              onClick={() => scrollToSection("about")}
              data-testid="link-about"
            >
              About
            </Button>
            <Button
              variant="ghost"
              onClick={() => scrollToSection("services")}
              data-testid="link-services"
            >
              Services
            </Button>
            <Button
              variant="ghost"
              onClick={() => scrollToSection("portfolio")}
              data-testid="link-portfolio"
            >
              Portfolio
            </Button>
            <Button
              variant="ghost"
              onClick={() => scrollToSection("testimonials")}
              data-testid="link-testimonials"
            >
              Testimonials
            </Button>
            <Button
              variant="ghost"
              onClick={() => scrollToSection("contact")}
              data-testid="link-contact"
            >
              Contact
            </Button>
          </nav>

          <div className="hidden md:block">
            <Button
              onClick={() => scrollToSection("contact")}
              data-testid="button-get-quote"
            >
              Get Free Quote
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-menu-toggle"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t bg-background" data-testid="menu-mobile">
          <nav className="flex flex-col p-4 gap-2">
            <Button
              variant="ghost"
              className="justify-start"
              onClick={() => scrollToSection("about")}
              data-testid="link-about-mobile"
            >
              About
            </Button>
            <Button
              variant="ghost"
              className="justify-start"
              onClick={() => scrollToSection("services")}
              data-testid="link-services-mobile"
            >
              Services
            </Button>
            <Button
              variant="ghost"
              className="justify-start"
              onClick={() => scrollToSection("portfolio")}
              data-testid="link-portfolio-mobile"
            >
              Portfolio
            </Button>
            <Button
              variant="ghost"
              className="justify-start"
              onClick={() => scrollToSection("testimonials")}
              data-testid="link-testimonials-mobile"
            >
              Testimonials
            </Button>
            <Button
              variant="ghost"
              className="justify-start"
              onClick={() => scrollToSection("contact")}
              data-testid="link-contact-mobile"
            >
              Contact
            </Button>
            <Button
              onClick={() => scrollToSection("contact")}
              className="mt-2"
              data-testid="button-get-quote-mobile"
            >
              Get Free Quote
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
