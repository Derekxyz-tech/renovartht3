import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/image_1761088179512.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-card border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-8">
          <div>
            <img
              src={logoImage}
              alt="RenovArt Logo"
              className="h-8 md:h-10 w-auto mb-4"
              data-testid="img-footer-logo"
            />
            <p className="text-sm md:text-base text-muted-foreground mb-4">
              Transforming spaces with creativity and precision in Port-au-Prince, Haiti.
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="h-9 w-9" data-testid="link-facebook">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9" data-testid="link-instagram">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9" data-testid="link-linkedin">
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-base md:text-lg mb-4" data-testid="text-quick-links-title">
              Quick Links
            </h3>
            <nav className="space-y-2">
              <Button
                variant="ghost"
                className="h-auto p-0 hover:bg-transparent text-muted-foreground hover:text-foreground justify-start"
                onClick={() => scrollToSection("about")}
                data-testid="link-footer-about"
              >
                About Us
              </Button>
              <br />
              <Button
                variant="ghost"
                className="h-auto p-0 hover:bg-transparent text-muted-foreground hover:text-foreground justify-start"
                onClick={() => scrollToSection("services")}
                data-testid="link-footer-services"
              >
                Services
              </Button>
              <br />
              <Button
                variant="ghost"
                className="h-auto p-0 hover:bg-transparent text-muted-foreground hover:text-foreground justify-start"
                onClick={() => scrollToSection("portfolio")}
                data-testid="link-footer-portfolio"
              >
                Portfolio
              </Button>
              <br />
              <Button
                variant="ghost"
                className="h-auto p-0 hover:bg-transparent text-muted-foreground hover:text-foreground justify-start"
                onClick={() => scrollToSection("contact")}
                data-testid="link-footer-contact"
              >
                Contact
              </Button>
            </nav>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-base md:text-lg mb-4" data-testid="text-services-footer-title">
              Services
            </h3>
            <nav className="space-y-2 text-sm md:text-base text-muted-foreground">
              <p>Residential Renovation</p>
              <p>Commercial Projects</p>
              <p>Custom Design</p>
              <p>Free Consultation</p>
            </nav>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-base md:text-lg mb-4" data-testid="text-contact-footer-title">
              Contact Info
            </h3>
            <div className="space-y-3 text-sm md:text-base">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 md:h-5 md:w-5 mt-0.5 flex-shrink-0 text-primary" />
                <span className="text-muted-foreground" data-testid="text-footer-address">
                  Port-au-Prince, Haiti
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0 text-primary" />
                <span className="text-muted-foreground" data-testid="text-footer-phone">
                  +509 1234 5678
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0 text-primary" />
                <span className="text-muted-foreground" data-testid="text-footer-email">
                  info@renovart.ht
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t text-center text-sm text-muted-foreground">
          <p data-testid="text-copyright">
            © {currentYear} RenovArt. All rights reserved. Licensed and insured renovation contractor.
          </p>
        </div>
      </div>
    </footer>
  );
}
