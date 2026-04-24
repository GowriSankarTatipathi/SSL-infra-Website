import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Mail } from "lucide-react";
import logo from "@/assets/elephant-logo.png";
import { ThemeToggle } from "@/components/ThemeToggle";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/projects" },
  { label: "Machinery", path: "/machinery" },
  { label: "Why Choose Us", path: "/why-choose-us" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-navy-gradient shadow-xl py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="SSL INFRAA Logo" className="h-10 w-auto" />
          <div className="flex flex-col leading-none">
            <span className="text-xl font-heading font-black text-accent-foreground tracking-wider">
              SSL <span className="text-gradient-copper">INFRAA</span>
            </span>
            <span className="text-[9px] text-steel tracking-[0.2em] uppercase">
              Infrastructure Contractors
            </span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3 py-2 text-sm font-medium font-heading tracking-wide rounded transition-colors ${
                location.pathname === link.path
                  ? "text-copper"
                  : "text-primary-foreground/80 hover:text-copper"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle />
          <a href="mailto:sslinfraa999@gmail.com">
            <Button variant="copper" size="sm" className="gap-2">
              <Mail className="w-4 h-4" />
              Email Us
            </Button>
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-primary-foreground p-2"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-navy-gradient border-t border-copper/20 mt-2">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-3 text-sm font-heading font-medium rounded transition-colors ${
                  location.pathname === link.path
                    ? "text-copper bg-navy-light/50"
                    : "text-primary-foreground/80 hover:text-copper"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a href="mailto:sslinfraa999@gmail.com" className="mt-2">
              <Button variant="copper" size="sm" className="w-full gap-2">
                <Mail className="w-4 h-4" />
                Email Us
              </Button>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
