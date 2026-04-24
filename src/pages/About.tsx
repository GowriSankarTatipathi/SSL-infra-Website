import { Seo } from "@/components/Seo";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import aboutImg from "@/assets/about-hero.jpg";
import { Shield, Heart, BookOpen, HardHat, Award, HandshakeIcon, Eye, Flame, Target } from "lucide-react";

const values = [
  { icon: Award, title: "Quality, Health, Safety & Environment", desc: "Uncompromising commitment to QHSE standards across all projects." },
  { icon: HandshakeIcon, title: "Trust & Respect", desc: "An open relationship with employees based on mutual trust, respect and success." },
  { icon: BookOpen, title: "Transparency & Discipline", desc: "Transparency, accountability and discipline in all business operations." },
  { icon: Shield, title: "Risk Awareness", desc: "Best in class risk awareness and mitigation strategies." },
  { icon: Heart, title: "Integrity", desc: "Integrity in all we do — honest dealings with every stakeholder." },
  { icon: HardHat, title: "Latest Machinery", desc: "Employing latest construction tools & machinery for optimal results." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};
const About = () => (
  <div>
    <Seo title="About Us" description="Building Since 2016. Learn about SSL INFRAA's history and values." />
    <section className="relative h-[60vh] min-h-[400px] flex items-center">
      <div className="absolute inset-0">
        <img src={aboutImg} alt="Excavation work" className="w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
      </div>
      <div className="relative container mx-auto px-4 pt-20">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="text-xs font-heading font-bold tracking-[0.3em] uppercase text-copper mb-3 block">About Us</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-primary-foreground">Our Story</h1>
        </motion.div>
      </div>
    </section>

    {/* About */}
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <SectionHeading label="Our Journey" title="Building Since 2016" />
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>SSL Infraa is an infrastructure company founded in the year 2016. SSL INFRAA was formed to take part in a nation building process by its contribution to the infrastructure sector and thereafter built a solid reputation for market excellence, drawing on a rich history and a strong heritage of quality, stability and innovative leadership in the marketplace for over 9 years.</p>
            <p>Our pledge is to establish lasting relationships with our customers by exceeding their expectations and gaining their trust, through exceptional performance by every member of the construction team. We believe greater efficiency is achieved when man & machine work in perfect harmony.</p>
            <p>Innovations in construction tools & machinery has a positive impact on construction industry, by reducing human efforts, increasing construction speed, increasing efficiency and accuracy in construction.</p>
          </div>
        </div>
      </div>
    </section>

    {/* Strength, Performance, Passion */}
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card border border-border rounded-lg p-8">
            <Target className="w-8 h-8 text-copper mb-4" />
            <h3 className="font-heading font-bold text-xl text-copper mb-3">Strength</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">We are a solid partner for our customers and all stakeholders based on the integrity and competency of our people, our experience, and our track record for delivering results. Greater compatibility between leadership and subordinates in planning, resource management and schedule of execution results in timely completion with greater precision and efficiency.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-card border border-border rounded-lg p-8">
            <Flame className="w-8 h-8 text-copper mb-4" />
            <h3 className="font-heading font-bold text-xl text-copper mb-3">Performance</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">We employ latest machineries and skilled labor to handle them, so that man and machine work in harmony to successfully complete a project with greater precision & efficiency. We demand excellence from every employee, to deliver on our promises and continuously search for new and better ways.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-card border border-border rounded-lg p-8">
            <Heart className="w-8 h-8 text-copper mb-4" />
            <h3 className="font-heading font-bold text-xl text-copper mb-3">Passion</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">We care about and we are personally committed to everything we do, especially our people and their safety and development, our customers and their success, and the world we inhabit, in particular the people and environment in the communities where we live and work.</p>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Approach & Commitment */}
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-card border border-border rounded-lg p-8">
            <h3 className="font-heading font-bold text-xl text-copper mb-4">Our Approach</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">At SSL Infraa, we believe integrity and high performance standards must come from the top — our senior executives are involved in projects from day one until final closeout. The key to professional project execution is fundamental — anticipate and eliminate problems before they happen. Our team works with owners, construction teams, designers and engineers to plan, budget and schedule every aspect. Sound management skills, seasoned field supervision and competent subcontractors work together to keep projects on track.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-card border border-border rounded-lg p-8">
            <h3 className="font-heading font-bold text-xl text-copper mb-4">Our Commitment</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">A commitment is only as good as the company that makes it. Building facilities that are economical, reliable and efficient has been SSL Infraa's commitment since 2016. Our team of construction professionals offers a single source solution for all construction related needs. Whether it's restoration, site preparation, a new facility or facility renovation, we have the experience and personnel to provide the highest quality construction on schedule and within budget.</p>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <SectionHeading label="Our Core Values" title="What Drives Us" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {values.map((v, i) => (
            <motion.div key={v.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="flex items-start gap-4 p-4">
              <div className="w-12 h-12 rounded-md bg-copper/10 flex items-center justify-center shrink-0">
                <v.icon className="w-6 h-6 text-copper" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-foreground mb-1 text-sm">{v.title}</h4>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Financial Strength */}
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeading label="Financial Strength" title="Growing Year on Year" description="Our financial strength comes from the depth of our experience established over years of history. Our long standing stability provides clients with peace of mind and confidence." />
        <div className="max-w-3xl mx-auto">
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-navy-gradient text-primary-foreground">
                  <th className="px-6 py-3 text-left font-heading font-bold">Financial Year</th>
                  <th className="px-6 py-3 text-right font-heading font-bold">Turnover (₹)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { year: "2016-17", amount: "5,60,23,422" },
                  { year: "2017-18", amount: "7,43,16,823" },
                  { year: "2018-19", amount: "9,32,43,612" },
                  { year: "2019-20", amount: "5,13,62,302" },
                  { year: "2021-22", amount: "3,24,82,512" },
                  { year: "2022-23", amount: "10,31,18,754" },
                  { year: "2023-24", amount: "18,19,11,664" },
                  { year: "2024-25", amount: "23,14,41,205" },
                ].map((row, i) => (
                  <tr key={row.year} className={i % 2 === 0 ? "bg-card" : "bg-secondary"}>
                    <td className="px-6 py-3 font-heading font-semibold text-foreground">{row.year}</td>
                    <td className="px-6 py-3 text-right text-muted-foreground">₹ {row.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    {/* Leadership */}
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <SectionHeading label="Leadership" title="Meet Our Leader" />
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-lg mx-auto text-center bg-card border border-border rounded-lg p-8">
          <div className="w-24 h-24 rounded-full bg-navy-gradient flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl font-heading font-black text-primary-foreground">TM</span>
          </div>
          <h3 className="font-heading font-bold text-xl text-foreground">T. Mahesh Reddy</h3>
          <p className="text-copper font-heading text-sm font-semibold mt-1 mb-3">Managing Partner</p>
          <p className="text-sm text-muted-foreground leading-relaxed">With extensive experience in infrastructure contracting, T. Mahesh Reddy founded SSL INFRAA with a vision to contribute to nation building through infrastructure development, maintaining the highest standards of integrity and performance.</p>
        </motion.div>
      </div>
    </section>
  </div>
);

export default About;
