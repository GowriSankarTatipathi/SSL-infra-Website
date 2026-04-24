import { Seo } from "@/components/Seo";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shovel, Mountain, Building2, Truck, HardHat, Cog, ArrowRight, CheckCircle2 } from "lucide-react";

const services = [
  {
    icon: Shovel,
    title: "Earthwork and Land Development",
    desc: "Comprehensive earthwork services including site clearing, grading, filling, and leveling for infrastructure, industrial, and commercial projects.",
    scope: ["Site clearing & grubbing", "Cut and fill operations", "Ground leveling & grading", "Foundation excavation", "Bulk earth moving"],
    benefits: ["Precise grade control", "Modern fleet of excavators and tippers", "Experienced operators", "Cost-effective execution"],
  },
  {
    icon: Mountain,
    title: "Hill Cutting and Excavation",
    desc: "Specialized hill cutting and rock excavation for road construction, site development, and terrain modification using breakers and heavy excavators.",
    scope: ["Hill cutting & benching", "Rock excavation", "Slope stabilization", "Terrain modification", "Access road creation"],
    benefits: ["Advanced breaker equipment", "Safety-first approach", "Efficient material removal", "Environmental compliance"],
  },
  {
    icon: Building2,
    title: "Road Formation and CC Roads",
    desc: "Complete road formation services including sub-grade preparation, base course laying, and cement concrete road construction.",
    scope: ["Sub-grade preparation", "Base & sub-base course", "Cement concrete road laying", "Road shoulder formation", "Drainage construction"],
    benefits: ["Quality-controlled concrete", "Experienced road crews", "Timely completion", "Durable construction"],
  },
  {
    icon: Truck,
    title: "Boulder Supply and Crusher Support",
    desc: "Reliable supply of boulders and aggregates to crusher units and construction sites with a dedicated fleet of tippers.",
    scope: ["Boulder sourcing & supply", "Aggregate transportation", "Crusher feeding support", "Material staging", "Volume supply management"],
    benefits: ["Own fleet of 12+ tippers", "Consistent supply chain", "Competitive pricing", "Reliable logistics"],
  },
  {
    icon: HardHat,
    title: "Infrastructure Site Preparation",
    desc: "End-to-end site preparation for thermal power plants, industrial facilities, and large infrastructure developments.",
    scope: ["Site surveying & planning", "Land clearing", "Utility trenching", "Compound & access roads", "Temporary infrastructure"],
    benefits: ["Turnkey site development", "Multi-disciplinary approach", "Large-scale capability", "Project coordination"],
  },
  {
    icon: Cog,
    title: "Heavy Machinery Support",
    desc: "Providing heavy construction machinery on hire for infrastructure projects, complete with skilled operators and maintenance support.",
    scope: ["Excavator deployment", "Tipper fleet services", "Compaction equipment", "Breaker services", "Roller operations"],
    benefits: ["Well-maintained fleet", "Trained operators", "Flexible deployment", "24/7 availability"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Services = () => (
  <div>
    <Seo title="Our Services" description="Comprehensive infrastructure contracting services from earthwork to road construction." />
    <section className="relative h-[50vh] min-h-[350px] flex items-center bg-navy-gradient">
      <div className="container mx-auto px-4 pt-20">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="text-xs font-heading font-bold tracking-[0.3em] uppercase text-copper mb-3 block">Our Expertise</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-primary-foreground">Services</h1>
          <p className="text-primary-foreground/70 mt-4 max-w-xl">Comprehensive infrastructure contracting services from earthwork to road construction.</p>
        </motion.div>
      </div>
    </section>

    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="space-y-16">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              className={`grid md:grid-cols-2 gap-10 items-start ${i % 2 !== 0 ? "md:direction-rtl" : ""}`}
            >
              <div className={i % 2 !== 0 ? "md:order-2" : ""}>
                <div className="w-14 h-14 rounded-lg bg-copper/10 flex items-center justify-center mb-4">
                  <service.icon className="w-7 h-7 text-copper" />
                </div>
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-3">{service.title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">{service.desc}</p>
                <Link to="/contact">
                  <Button variant="copper" className="gap-2">Get a Quote <ArrowRight className="w-4 h-4" /></Button>
                </Link>
              </div>
              <div className={`space-y-6 ${i % 2 !== 0 ? "md:order-1" : ""}`}>
                <div className="bg-secondary rounded-lg p-6">
                  <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-copper mb-3">Scope of Work</h4>
                  <ul className="space-y-2">
                    {service.scope.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-copper shrink-0" /> {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-secondary rounded-lg p-6">
                  <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-copper mb-3">Key Benefits</h4>
                  <ul className="space-y-2">
                    {service.benefits.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-copper shrink-0" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Services;
