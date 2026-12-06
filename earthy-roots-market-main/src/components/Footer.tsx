import { Link } from "react-router-dom";
import { Leaf, Facebook, Instagram, Twitter, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Leaf className="h-6 w-6" />
              <span className="text-lg font-bold">Sustainable Sibagat Green Harvest</span>
            </div>
            <p className="text-primary-foreground/80 text-sm">
              Your trusted partner for fresh seeds and sustainable farming. Grow with nature, harvest with care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2 text-sm">
              <Link to="/" className="block hover:text-accent transition-colors">
                Home
              </Link>
              <Link to="/products" className="block hover:text-accent transition-colors">
                Products
              </Link>
              <Link to="/about" className="block hover:text-accent transition-colors">
                About Us
              </Link>
              <Link to="/contact" className="block hover:text-accent transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <div className="space-y-2 text-sm">
              <Link to="/products?category=seeds" className="block hover:text-accent transition-colors">
                Seeds
              </Link>
              <Link to="/products?category=plants" className="block hover:text-accent transition-colors">
                Potted Plants
              </Link>
              <Link to="/products?category=fertilizers" className="block hover:text-accent transition-colors">
                Fertilizers
              </Link>
              <Link to="/products?category=tools" className="block hover:text-accent transition-colors">
                Garden Tools
              </Link>
            </div>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="font-semibold mb-4">Connect With Us</h3>
            <div className="flex gap-4 mb-4">
              <a href="#" className="hover:text-accent transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="mailto:info@greenharvest.com" className="hover:text-accent transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm text-primary-foreground/80">
              Email: info@sibagatgreenharvest.com
            </p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/80">
          <p>&copy; {new Date().getFullYear()} Sustainable Sibagat Green Harvest. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
