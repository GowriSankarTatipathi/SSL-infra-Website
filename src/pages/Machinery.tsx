import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import machineryImg from "@/assets/machinery-hero.jpg";
import projectMachinery1 from "@/assets/project-machinery1.jpg";
import { Truck, HardHat, Droplets, Cog, Wrench, Tractor } from "lucide-react";

const equipment = [
  { icon: Truck, name: "Hywa Tippers", qty: 12, desc: "Heavy-duty tippers for bulk earth and material transport" },
  { icon: HardHat, name: "Excavators", qty: 3, spec: "300-1, 220-2", desc: "Hydraulic excavators for earthwork, digging and loading" },
  { icon: Wrench, name: "JCB", qty: 1, desc: "Versatile backhoe loader for multiple site tasks" },
  { icon: Droplets, name: "Water Tanker", qty: 1, desc: "Water supply for dust control and soil compaction" },
  { icon: Cog, name: "Soil Compactor", qty: 1, desc: "Vibratory compactor for ground compaction" },
  { icon: Cog, name: "IR Rollers", qty: 3, desc: "Industrial road rollers for surface finishing" },
  { icon: Truck, name: "Mahindra Pickup", qty: 2, desc: "Utility vehicles for site supervision and transport" },
  { icon: Wrench, name: "JCB Breaker 205", qty: 1, desc: "Hydraulic breaker for rock and boulder breaking" },
  { icon: Tractor, name: "Tractors", qty: 2, desc: "For material haulage and site support work" },
  { icon: Tractor, name: "Tractor Dozers", qty: 2, desc: "Dozer attachments for pushing, grading and leveling" },
];

const totalMachines = equipment.reduce((sum, e) => sum + e.qty, 0);

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const Machinery = () => (
  <div>
    <section className="relative h-[50vh] min-h-[350px] flex items-center">
      <div className="absolute inset-0">
        <img src={machineryImg} alt="Fleet of construction machinery" className="w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
      </div>
      <div className="relative container mx-auto px-4 pt-20">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <span className="text-xs font-heading font-bold tracking-[0.3em] uppercase text-copper mb-3 block">Our Fleet</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-primary-foreground">Machinery & Equipment</h1>
          <p className="text-primary-foreground/70 mt-4 max-w-xl">Man & machine working in perfect harmony for efficient project execution.</p>
        </motion.div>
      </div>
    </section>

    {/* Real machinery photo section */}
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto rounded-lg overflow-hidden shadow-lg">
          <img src={projectMachinery1} alt="SSL INFRAA machinery at work" className="w-full h-auto" />
        </div>
      </div>
    </section>

    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <SectionHeading
          label="Execution Capability"
          title={`${totalMachines}+ Machines Strong`}
          description="Our well-maintained fleet of modern construction machinery enables us to execute projects of any scale with efficiency and reliability."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {equipment.map((item, i) => (
            <motion.div
              key={item.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="bg-card border border-border rounded-lg p-6 hover:border-copper/40 hover:shadow-lg transition-all text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-copper-gradient transition-all">
                <item.icon className="w-7 h-7 text-copper group-hover:text-accent-foreground" />
              </div>
              <h3 className="font-heading font-bold text-foreground mb-1">{item.name}</h3>
              <div className="text-3xl font-heading font-black text-copper mb-2">{item.qty}</div>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
              {"spec" in item && item.spec && (
                <p className="text-xs text-copper/70 mt-1 font-heading">({item.spec})</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Machinery;
