import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Calendar, Truck, Users, Shield, CheckCircle2, Clock, ArrowRight } from "lucide-react";

const reasons = [
  { icon: Calendar, title: "Experienced Since 2016", desc: "Nearly a decade of proven infrastructure contracting experience across multiple states and project types." },
  { icon: Truck, title: "Modern Machinery Fleet", desc: "A fleet of 25+ well-maintained machines including tippers, excavators, rollers, compactors, and breakers." },
  { icon: Users, title: "Skilled Workforce", desc: "Trained operators, supervisors, and support staff who understand the demands of large-scale infrastructure work." },
  { icon: Shield, title: "Quality & Safety Standards", desc: "Strict adherence to quality benchmarks and safety protocols at every project site." },
  { icon: CheckCircle2, title: "Reliable Project Execution", desc: "Consistent track record of delivering on promises. Our clients trust us with their most critical projects." },
  { icon: Clock, title: "On-Time Delivery", desc: "Disciplined project management ensures timelines are met without compromising on quality." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const WhyChooseUs = () => (
  <div>
    <section className="relative h-[50vh] min-h-[350px] flex items-center bg-navy-gradient">
      <div className="container mx-auto px-4 pt-20">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <span className="text-xs font-heading font-bold tracking-[0.3em] uppercase text-copper mb-3 block">Our Strengths</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-primary-foreground">Why Choose Us</h1>
        </motion.div>
      </div>
    </section>

    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeading label="The SSL INFRAA Advantage" title="Why Clients Trust Us" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reasons.map((r, i) => (
            <motion.div key={r.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-card border border-border rounded-lg p-8 hover:border-copper/40 hover:shadow-lg transition-all">
              <div className="w-14 h-14 rounded-lg bg-copper/10 flex items-center justify-center mb-5">
                <r.icon className="w-7 h-7 text-copper" />
              </div>
              <h3 className="font-heading font-bold text-xl text-foreground mb-3">{r.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-14">
          <Link to="/contact">
            <Button variant="copper" size="lg" className="gap-2 text-base px-8 py-6">Partner With Us <ArrowRight className="w-5 h-5" /></Button>
          </Link>
        </div>
      </div>
    </section>
  </div>
);

export default WhyChooseUs;
