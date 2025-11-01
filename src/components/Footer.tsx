import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Safi Seaside Tours</h3>
            <p className="text-sm text-primary-foreground/80 mb-4">
              Guiding Unforgettable Journeys through Nova Scotia's coastal beauty,
              history, and charm.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              <Link to="/" className="text-sm hover:text-secondary transition-smooth">
                Home
              </Link>
              <Link to="/tours" className="text-sm hover:text-secondary transition-smooth">
                Tours & Experiences
              </Link>
              <Link to="/about" className="text-sm hover:text-secondary transition-smooth">
                About Us
              </Link>
              <Link to="/airport-transfers" className="text-sm hover:text-secondary transition-smooth">
                Airport Transfers
              </Link>
              <Link to="/gallery" className="text-sm hover:text-secondary transition-smooth">
                Gallery
              </Link>
              <Link to="/contact" className="text-sm hover:text-secondary transition-smooth">
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <a
                href="tel:19024027263"
                className="flex items-center space-x-2 text-sm hover:text-secondary transition-smooth"
              >
                <Phone className="w-4 h-4" />
                <span>1 (902) 402-7263</span>
              </a>
              <a
                href="mailto:info@safiseasidetours.ca"
                className="flex items-center space-x-2 text-sm hover:text-secondary transition-smooth"
              >
                <Mail className="w-4 h-4" />
                <span>info@safiseasidetours.ca</span>
              </a>
              <div className="flex items-start space-x-2 text-sm">
                <MapPin className="w-4 h-4 mt-1" />
                <span>Halifax, Nova Scotia</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Safi Seaside Tours. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
