import { Seo } from "@/components/Seo";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import heroImg from "@/assets/hero-construction.jpg";
import projectEarthwork from "@/assets/project-earthwork.jpg";
import projectSubgrade from "@/assets/project-subgrade.jpg";
import projectBlasting from "@/assets/project-blasting.jpg";
import projectGraded from "@/assets/project-graded.jpg";
import projectSite1 from "@/assets/project-site1.jpg";
import {
  Mail, ArrowRight, Mountain, Truck, HardHat, Building2,
  Shovel, Cog, Calendar, FolderOpen, TruckIcon, Activity,
  Shield, Clock, Users, CheckCircle2,
  MapPin,
} from "lucide-react";

const services = [
  { icon: Shovel, title: "Earth Work & Site Leveling", desc: "Large-scale earthwork, leveling, and site preparation for infrastructure and power projects." },
  { icon: Mountain, title: "Hill Cutting & Excavation", desc: "Precision hill-way cutting and excavation with modern heavy equipment and breakers." },
  { icon: Truck, title: "Boulder Supply & Crusher Support", desc: "Supply of boulders and mucking to crushers for dam and highway construction." },
  { icon: Building2, title: "Road Formation & CC Roads", desc: "Complete road formation including sub-grade work and cement concrete roads." },
  { icon: HardHat, title: "Blasting & Rock Breaking", desc: "Controlled blasting work and rock breaking for hill cutting and site clearing." },
  { icon: Cog, title: "Sub-Grade Earth Work", desc: "Sub-grade top earth work – graded and rolled for highway and road projects." },
];

const stats = [
  { icon: Calendar, value: "9+", label: "Years Experience" },
  { icon: FolderOpen, value: "5+", label: "Major Projects" },
  { icon: TruckIcon, value: "28+", label: "Machinery Fleet" },
  { icon: Activity, value: "₹23Cr+", label: "Annual Turnover" },
];

const projects = [
  { title: "NCCPPL – Muttukur Thermal Power Project", location: "Muttukur, AP", desc: "Earth Work and Leveling", year: "2016–2019", image: projectEarthwork },
  { title: "MEIL – Polavaram Project", location: "Polavaram, AP", desc: "Supply of Boulders Mucking to 650 Crusher. JV with Rakesh Infraa", year: "2020–2022", image: projectSubgrade },
  { title: "PNC Infra – NH-04 Chitradurga Bypass", location: "Chitradurga, Karnataka", desc: "Earth work and boulders 0.600mm size supplied to Crusher. JV with Rakesh Infraa", year: "2021–2022", image: projectBlasting },
  { title: "RVR Infra – DRDO Pullur", location: "Pullur (Chittoor), AP", desc: "Hill-way Cutting & Formation of CC Roads. JV with Rakesh Infraa", year: "2022–2023", image: projectGraded },
  { title: "Monte Carlo – NH-04 Project", location: "Karnataka", desc: "BCE – P3 P1 & P2 P1. JV with Rakesh Infraa. Currently ongoing.", year: "2022–2026", image: projectSite1 },
];

const whyUs = [
  { icon: Calendar, title: "Experienced Since 2016" },
  { icon: Truck, title: "Modern Machinery Fleet" },
  { icon: Users, title: "Skilled Workforce" },
  { icon: Shield, title: "Quality & Safety Standards" },
  { icon: CheckCircle2, title: "Reliable Project Execution" },
  { icon: Clock, title: "On-Time Delivery" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const Index = () => {
  return (
    <div>
      <Seo title="Home" description="SSL INFRAA - Reliable Infrastructure Execution for Roads, Earthwork & Civil Projects" />
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            transition={{ duration: 1.5, ease: "easeOut" }}
            src={heroImg} 
            alt="Infrastructure construction site with excavators" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 hero-overlay" />
        </div>
        <div className="relative container mx-auto px-4 pt-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block text-xs font-heading font-bold tracking-[0.3em] uppercase text-copper mb-4">
              Since 2016 • Nation Building Through Infrastructure
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-black text-primary-foreground leading-[1.1] mb-6">
              Reliable Infrastructure Execution for{" "}
              <span className="text-gradient-copper">Roads, Earthwork</span> & Civil Projects
            </h1>
            <p className="text-lg text-primary-foreground/70 max-w-xl mb-8 leading-relaxed">
              SSL INFRAA has built a solid reputation for market excellence, drawing on a rich history 
              and a strong heritage of quality, stability and innovative leadership in infrastructure contracting.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact">
                <Button variant="copper" size="lg" className="text-base px-8 py-6">
                  Get a Quote <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <a href="mailto:sslinfraa999@gmail.com">
                <Button variant="hero" size="lg" className="text-base px-8 py-6">
                  <Mail className="w-5 h-5" /> Email Us
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading
            label="Who We Are"
            title="Building India's Infrastructure"
            description="SSL INFRAA is an infrastructure company founded in 2016 to take part in the nation building process through its contribution to the infrastructure sector."
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            We believe greater efficiency is achieved when man & machine work in perfect harmony. 
            Innovations in construction tools & machinery have a positive impact on the construction industry, 
            reducing human efforts, increasing construction speed, efficiency and accuracy. Led by Managing Partner 
            T. Mahesh Reddy, SSL INFRAA has built lasting relationships with clients by exceeding their expectations 
            and gaining their trust through exceptional performance.
          </motion.p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <SectionHeading label="What We Do" title="Our Services" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-card rounded-lg p-6 border border-border hover:border-copper/40 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 rounded-md bg-copper/10 flex items-center justify-center mb-4 group-hover:bg-copper-gradient group-hover:text-accent-foreground transition-all">
                  <service.icon className="w-6 h-6 text-copper group-hover:text-accent-foreground" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-2 text-foreground">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{service.desc}</p>
                <Link to="/services" className="text-sm font-heading font-semibold text-copper hover:text-copper-dark transition-colors inline-flex items-center gap-1">
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-navy-gradient" />
        <div className="relative container mx-auto px-4">
          <SectionHeading label="Our Track Record" title="Experience That Delivers" light />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 text-copper mx-auto mb-3" />
                <div className="text-4xl md:text-5xl font-heading font-black text-primary-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-steel font-heading tracking-wide">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects with real images */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading label="Our Portfolio" title="Featured Projects" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-card border border-border rounded-lg overflow-hidden hover:border-copper/40 hover:shadow-lg transition-all"
              >
                <div className="h-48 overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <span className="text-xs font-heading font-bold text-copper tracking-wider">{project.year}</span>
                  <h3 className="font-heading font-bold text-lg mt-2 mb-1 text-foreground">{project.title}</h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                    <MapPin className="w-3 h-3" />
                    {project.location}
                  </div>
                  <p className="text-sm text-muted-foreground">{project.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/projects">
              <Button variant="copper" className="gap-2">View All Projects <ArrowRight className="w-4 h-4" /></Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <SectionHeading label="Our Strengths" title="Why Choose SSL INFRAA" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {whyUs.map((item, i) => (
              <motion.div
                key={item.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="text-center p-4"
              >
                <div className="w-14 h-14 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-3">
                  <item.icon className="w-6 h-6 text-copper" />
                </div>
                <h4 className="font-heading font-semibold text-sm text-foreground">{item.title}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-navy-gradient" />
        <div className="relative container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
              Ready to Build Your Next Project?
            </h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">
              Partner with SSL INFRAA for reliable infrastructure execution backed by 9+ years of experience and a fleet of 28+ modern machines.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact">
                <Button variant="copper" size="lg" className="text-base px-8 py-6">
                  Get a Quote <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <a href="mailto:sslinfraa999@gmail.com">
                <Button variant="hero" size="lg" className="text-base px-8 py-6">
                  <Mail className="w-5 h-5" /> Email Us
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
