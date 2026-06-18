import { motion } from "framer-motion";
import { ExternalLink, Github, Code2, BookOpen } from "lucide-react";

const projects = [
  {
    title: "School Management System",
    desc: "A comprehensive C++ school management system covering students, teachers, finances, exams, and attendance tracking.",
    icon: Code2,
    github: "https://github.com/hamzaahsan06/School-Management-System",
  },
  {
    title: "Library And Resource Management System",
    desc: "A full-featured C++ console app for managing library resources across multiple user roles, with persistent CSV-based data storage.",
    icon: BookOpen,
    github: "https://github.com/hamzaahsan06/Library-Resource-Management-System",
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
            Selected <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-xs text-muted-foreground mt-2 max-w-md mx-auto text-center balance">
            A collection of projects built through dedicated development hours and continuous learning.
            Click on any project link to check out the GitHub repository.
          </p>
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
