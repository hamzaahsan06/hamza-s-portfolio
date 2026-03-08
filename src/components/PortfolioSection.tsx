import { motion } from "framer-motion";
import { ExternalLink, Github, Code2, BookOpen } from "lucide-react";

const projects = [
  {
    title: "School Management System",
    desc: "A complete management system built as a 1st semester project using C/C++.",
    icon: Code2,
    github: "https://github.com/HamzaDoingCode/School-Management-System",
  },
  {
    title: "Library Management System",
    desc: "A library management solution for organizing and tracking books efficiently.",
    icon: BookOpen,
    github: "https://github.com/HamzaDoingCode/Library-Management-System",
  },
  // =============================================
  // HOW TO ADD NEW PROJECTS:
  // { title: "Name", desc: "Description", icon: Code2, github: "https://github.com/..." },
  // =============================================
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
            My <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground">Click on any project to view the GitHub repository</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.a
                key={i}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl overflow-hidden group cursor-pointer hover:border-primary/50 transition-colors block"
              >
                <div className="aspect-video bg-secondary/50 relative overflow-hidden flex items-center justify-center">
                  <Icon className="w-16 h-16 text-primary/30 group-hover:text-primary/60 transition-colors duration-500" />
                  <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <Github className="w-7 h-7 text-primary" />
                    <ExternalLink className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-semibold text-foreground">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{project.desc}</p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
