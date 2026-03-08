import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "School Management System",
    desc: "A complete management system built as a 1st semester project.",
    image: "/placeholder.svg",
  },
  {
    title: "Project Two",
    desc: "Description of your next project goes here.",
    image: "/placeholder.svg",
  },
  {
    title: "Project Three",
    desc: "Description of another project goes here.",
    image: "/placeholder.svg",
  },
  {
    title: "Project Four",
    desc: "Description of your project goes here.",
    image: "/placeholder.svg",
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="section-padding">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            My <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-muted-foreground">Projects and social media highlights</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-xl overflow-hidden group cursor-pointer hover:border-primary/50 transition-colors"
            >
              <div className="aspect-video bg-secondary relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <ExternalLink className="w-8 h-8 text-primary" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-heading font-semibold text-foreground">{project.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{project.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
