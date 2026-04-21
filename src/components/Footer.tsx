import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import logo from "@/assets/elephant-logo.png";

const Footer = () => {
  return (
    <footer className="bg-navy-gradient text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="SSL INFRAA Logo" className="h-10 w-auto" />
              <div className="flex flex-col leading-none">
                <span className="text-xl font-heading font-black tracking-wider text-primary-foreground">
                  SSL <span className="text-gradient-copper">INFRAA</span>
                </span>
                <span className="text-[9px] text-steel tracking-[0.15em] uppercase">
                  Infrastructure Contractors
                </span>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Building a solid reputation for market excellence since 2016, contributing to India's infrastructure sector with quality, stability and innovative leadership.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-copper mb-4 text-sm tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "About Us", path: "/about" },
                { label: "Services", path: "/services" },
                { label: "Projects", path: "/projects" },
                { label: "Machinery", path: "/machinery" },
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-primary-foreground/70 hover:text-copper transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-copper mb-4 text-sm tracking-wider uppercase">Our Services</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>Earth Work</li>
              <li>Hill Cutting & Excavation</li>
              <li>Road Formation & CC Roads</li>
              <li>Boulder Supply & Crusher Support</li>
              <li>Blasting Work</li>
              <li>Sub-Grade Earth Work</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-copper mb-4 text-sm tracking-wider uppercase">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-primary-foreground/70">
                <Mail className="w-4 h-4 mt-0.5 text-copper shrink-0" />
                <a href="mailto:sslinfraa999@gmail.com" className="hover:text-copper transition-colors">sslinfraa999@gmail.com</a>
              </li>
              <li className="flex items-start gap-3 text-sm text-primary-foreground/70">
                <MapPin className="w-4 h-4 mt-0.5 text-copper shrink-0" />
                <span>Secunderabad, Hyderabad - 500003</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-foreground/50">© {new Date().getFullYear()} SSL INFRAA. All rights reserved.</p>
          <p className="text-xs text-primary-foreground/50">Infrastructure Contracting Since 2016</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
