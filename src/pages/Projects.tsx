import { Seo } from "@/components/Seo";
import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { MapPin, Calendar, Building2 } from "lucide-react";
import projectEarthwork from "@/assets/project-earthwork.jpg";
import projectSubgrade from "@/assets/project-subgrade.jpg";
import projectBlasting from "@/assets/project-blasting.jpg";
import projectGraded from "@/assets/project-graded.jpg";
import projectSite1 from "@/assets/project-site1.jpg";
import projectMachinery1 from "@/assets/project-machinery1.jpg";

const allProjects = [
  { title: "NCCPPL – Muttukur Thermal Power Project", client: "NCCPPL", type: "Earthwork", scope: "Earth Work and Leveling for thermal power plant", location: "Muttukur, Andhra Pradesh", year: "2016–2019", image: projectEarthwork },
  { title: "MEIL – Polavaram Project", client: "MEIL", type: "Material Supply", scope: "Supply of Boulders Mucking to 650 Crusher. JV with Rakesh Infraa", location: "Polavaram, Andhra Pradesh", year: "2020–2022", image: projectSubgrade },
  { title: "PNC Infra – NH-04 Chitradurga Bypass", client: "PNC Infra", type: "Earthwork", scope: "Earth work and boulders 0.600mm size supplied to Crusher. JV with Rakesh Infraa", location: "Chitradurga, Karnataka", year: "2021–2022", image: projectBlasting },
  { title: "RVR Infra – DRDO Pullur", client: "RVR Infra", type: "Road Work", scope: "Hill-way Cutting & Formation of CC Roads. JV with Rakesh Infraa", location: "Pullur (Chittoor), Andhra Pradesh", year: "2022–2023", image: projectGraded },
  { title: "Monte Carlo – NH-04 Project (Ongoing)", client: "Monte Carlo Limited", type: "Infrastructure", scope: "BCE – P3 P1 & P2 P1. JV with Rakesh Infraa. Currently working.", location: "Karnataka", year: "2022–2026", image: projectSite1 },
];

const types = ["All", ...Array.from(new Set(allProjects.map((p) => p.type)))];

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? allProjects : allProjects.filter((p) => p.type === filter);

  return (
    <div>
      <Seo title="Projects Portfolio" description="A track record of delivering results for India's leading infrastructure companies." />
      <section className="relative h-[50vh] min-h-[350px] flex items-center bg-navy-gradient">
        <div className="container mx-auto px-4 pt-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-xs font-heading font-bold tracking-[0.3em] uppercase text-copper mb-3 block">Our Portfolio</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-primary-foreground">Projects</h1>
            <p className="text-primary-foreground/70 mt-4 max-w-xl">A track record of delivering results for India's leading infrastructure companies.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading label="Project Experience" title="Work That Speaks for Itself" />

          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {types.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-4 py-2 text-sm font-heading font-semibold rounded-md transition-all ${
                  filter === t
                    ? "bg-copper-gradient text-accent-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((project, i) => (
              <Dialog key={project.title}>
                <DialogTrigger asChild>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-card border border-border rounded-lg overflow-hidden hover:border-copper/40 hover:shadow-lg transition-all cursor-pointer"
                  >
                    <div className="h-56 overflow-hidden">
                      <img src={project.image} alt={project.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="px-2 py-1 text-xs font-heading font-bold bg-copper/10 text-copper rounded">{project.type}</span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="w-3 h-3" /> {project.year}
                        </span>
                      </div>
                      <h3 className="font-heading font-bold text-lg text-foreground mb-1">{project.title}</h3>
                      <div className="flex items-center gap-1 text-sm text-copper mb-2">
                        <Building2 className="w-3 h-3" /> {project.client}
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{project.scope}</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3" /> {project.location}
                      </div>
                    </div>
                  </motion.div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl p-1 bg-transparent border-none shadow-none">
                  <img src={project.image} alt={project.title} className="w-full h-auto rounded-md" />
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
