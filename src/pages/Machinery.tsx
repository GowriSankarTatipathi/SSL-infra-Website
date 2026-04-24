import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import machineryImg from "@/assets/machinery-hero.jpg";

import hywaTipperImg from "@/assets/hywa-tipper.png";
import excavatorImg from "@/assets/excavator.png";
import jcbBackhoeImg from "@/assets/jcb-backhoe.png";
import waterTankerImg from "@/assets/water-tanker.png";
import soilCompactorImg from "@/assets/soil-compactor.png";
import irRollerImg from "@/assets/ir-roller.png";
import mahindraPickupImg from "@/assets/mahindra-pickup.png";
import jcbBreakerImg from "@/assets/jcb-breaker.png";
import tractorImg from "@/assets/tractor.png";
import tractorDozerImg from "@/assets/tractor-dozer.png";

const equipment = [
  { image: hywaTipperImg, name: "Hywa Tippers", qty: 12, desc: "Heavy-duty tippers for bulk earth and material transport" },
  { image: excavatorImg, name: "Excavators", qty: 3, spec: "300-1, 220-2", desc: "Hydraulic excavators for earthwork, digging and loading" },
  { image: jcbBackhoeImg, name: "JCB", qty: 1, desc: "Versatile backhoe loader for multiple site tasks" },
  { image: waterTankerImg, name: "Water Tanker", qty: 1, desc: "Water supply for dust control and soil compaction" },
  { image: soilCompactorImg, name: "Soil Compactor", qty: 1, desc: "Vibratory compactor for ground compaction" },
  { image: irRollerImg, name: "IR Rollers", qty: 3, desc: "Industrial road rollers for surface finishing" },
  { image: mahindraPickupImg, name: "Mahindra Pickup", qty: 2, desc: "Utility vehicles for site supervision and transport" },
  { image: jcbBreakerImg, name: "JCB Breaker 205", qty: 1, desc: "Hydraulic breaker for rock and boulder breaking" },
  { image: tractorImg, name: "Tractors", qty: 2, desc: "For material haulage and site support work" },
  { image: tractorDozerImg, name: "Tractor Dozers", qty: 2, desc: "Dozer attachments for pushing, grading and leveling" },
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
              className="bg-card border border-border rounded-lg overflow-hidden hover:border-copper/40 hover:shadow-lg transition-all text-center group flex flex-col h-full"
            >
              <div className="w-full h-48 sm:h-40 overflow-hidden bg-muted">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="font-heading font-bold text-foreground mb-1">{item.name}</h3>
                <div className="text-3xl font-heading font-black text-copper mb-2">{item.qty}</div>
                <p className="text-xs text-muted-foreground flex-grow">{item.desc}</p>
                {"spec" in item && item.spec && (
                  <p className="text-xs text-copper/70 mt-2 font-heading">({item.spec})</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Machinery;
